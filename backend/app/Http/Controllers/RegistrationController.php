<?php

namespace App\Http\Controllers;

use App\Models\Owner;
use App\Models\Professional;
use App\Models\Attendant;
use App\Models\Registration;
use App\Models\User;
use App\Http\Requests\RegistrationRequest;
use Illuminate\Support\Facades\Hash;

class RegistrationController extends Controller
{
    private function generateUniqueCode($length = 10) {
        $characters = '0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';
        $charactersLength = strlen($characters);
        $code = '';
        for ($i = 0; $i < $length; $i++) {
            $code .= $characters[rand(0, $charactersLength - 1)];
        }
        return $code;
    }

    private function getUniqueCode($model, $length = 10) {
        do {
            $code = $this->generateUniqueCode($length);
        } while ($model::where('unique_code', $code)->exists());
        return $code;
    }

    public function create(RegistrationRequest $request)
    {
        $data = $request->validated();

        $registration = Registration::firstOrCreate(
            ['email' => $data['email']]
        );

        User::firstOrCreate(
            ['registration_id' => $registration->id],
            ['name' => $data['name']]
        );

        $passwordHashed = Hash::make($data['password']);

        switch ($data['type']) {
            case 'owner':
                Owner::firstOrCreate(
                    ['registration_id' => $registration->id],
                    [
                        'password' => $passwordHashed,
                        'unique_code' => $this->getUniqueCode(Owner::class),
                    ]
                );
                break;

            case 'attendant':
                Attendant::firstOrCreate(
                    ['registration_id' => $registration->id],
                    [
                        'password' => $passwordHashed,
                        'unique_code' => $this->getUniqueCode(Attendant::class),
                    ]
                );
                break;

            case 'professional':
                Professional::firstOrCreate(
                    ['registration_id' => $registration->id],
                    [
                        'password' => $passwordHashed,
                        'unique_code' => $this->getUniqueCode(Professional::class),
                    ]
                );
                break;
        }

        return response()->json([
            'status' => 201,
            'message' => 'Usuário registrado com sucesso!',
            'user' => [
                'id' => $registration->id,
                'name' => $registration->user->name,
                'email' => $registration->email,
                'type' => $data['type'],
            ],
        ]);
    }
}
