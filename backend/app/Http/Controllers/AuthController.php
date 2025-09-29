<?php

namespace App\Http\Controllers;

use App\Models\Registration;
use App\Models\Owner;
use App\Models\Attendant;
use App\Models\Professional;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Auth;

class AuthController extends Controller
{
    public function login(Request $request)
    {
        $request->validate([
            'email' => 'required|email',
            'password' => 'required|string',
            'type' => 'required|in:owner,attendant,professional',
        ]);

        $registration = Registration::where('email', $request->email)->first();
        if (!$registration) {
            return response()->json(['status' => 401, 'message' => 'Credenciais inválidas!'], 401);
        }

        $userTypeTable = null;
        switch ($request->type) {
            case 'owner':
                if (!Owner::where('registration_id', $registration->id)->exists()) {
                    return response()->json(['status' => 401, 'message' => 'Usuário não é um owner!'], 401);
                }
                $userTypeTable = Owner::class;
                break;
            case 'attendant':
                if (!Attendant::where('registration_id', $registration->id)->exists()) {
                    return response()->json(['status' => 401, 'message' => 'Usuário não é um attendant!'], 401);
                }
                $userTypeTable = Attendant::class;
                break;
            case 'professional':
                if (!Professional::where('registration_id', $registration->id)->exists()) {
                    return response()->json(['status' => 401, 'message' => 'Usuário não é um professional!'], 401);
                }
                $userTypeTable = Professional::class;
                break;
        }


        $userSpecific = $userTypeTable::where('registration_id', $registration->id)->first();

        if (!Hash::check($request->password, $userSpecific->password)) {
            return response()->json(['status' => 401, 'message' => 'Senha incorreta!'], 401);
        }

        $token = $registration->createToken('auth_token')->plainTextToken;

        return response()->json([
            'status' => 201,
            'message' => 'Login realizado com sucesso!',
            'user' => [
                'id' => $registration->id,
                'email' => $registration->email,
                'name' => $registration->user->name ?? null,
                'type' => $userTypeTable === Owner::class ? 'owner' : ($userTypeTable === Attendant::class ? 'attendant' : 'professional'),
                'unique_code' => $userSpecific->unique_code,
            ],
            'token' => $token,
        ], 201);
    }

    public function logout(Request $request)
    {
        $request->user()->currentAccessToken()->delete();

        return response()->json([
            'status' => 200,
            'message' => 'Logout realizado com sucesso!'
        ]);
    }
}
