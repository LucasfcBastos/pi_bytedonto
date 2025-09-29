<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class User extends Model
{
    protected $fillable = [
        'registration_id', // precisa estar aqui para o create()
        'name',
    ];

    public function registration()
    {
        return $this->belongsTo(Registration::class);
    }
}