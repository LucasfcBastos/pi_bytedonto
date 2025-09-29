<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Owner extends Model
{
    protected $fillable = [
        'registration_id',
        'password',
        'unique_code',
    ];

    // Relação com Registration
    public function registration()
    {
        return $this->belongsTo(Registration::class);
    }
}