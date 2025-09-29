<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;
use App\Models\Registration;
use App\Models\Owner;
use App\Models\Attendant;
use App\Models\Professional;

class RegistrationRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules()
    {
        $rules = [
            'name' => 'required|string|max:255',
            'email' => ['required', 'email'],
            'password' => 'required|string|min:6',
            'type' => 'required|in:owner,attendant,professional',
        ];

        if ($this->type === 'owner') {
            $rules['email'][] = Rule::unique('owners', 'registration_id')->where(function ($query) {
                $registration = Registration::where('email', $this->email)->first();
                return $registration ? $query->where('registration_id', $registration->id) : $query;
            });
        } elseif ($this->type === 'attendant') {
            $rules['email'][] = Rule::unique('attendants', 'registration_id')->where(function ($query) {
                $registration = Registration::where('email', $this->email)->first();
                return $registration ? $query->where('registration_id', $registration->id) : $query;
            });
        } elseif ($this->type === 'professional') {
            $rules['email'][] = Rule::unique('professionals', 'registration_id')->where(function ($query) {
                $registration = Registration::where('email', $this->email)->first();
                return $registration ? $query->where('registration_id', $registration->id) : $query;
            });
        }

        return $rules;
    }

    public function messages()
    {
        return [
            'name.required' => 'O nome é obrigatório.',
            'email.required' => 'O e-mail é obrigatório.',
            'email.email' => 'O e-mail deve ser válido.',
            'email.unique' => 'Este e-mail já está registrado para este tipo de usuário.',
            'password.required' => 'A senha é obrigatória.',
            'password.min' => 'A senha deve ter no mínimo 6 caracteres.',
            'type.required' => 'O tipo de usuário é obrigatório.',
            'type.in' => 'O tipo de usuário deve ser owner, attendant ou professional.',
        ];
    }
}
