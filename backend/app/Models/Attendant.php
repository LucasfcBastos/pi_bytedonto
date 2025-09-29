<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Attendant extends Model
{
    protected $fillable = [
        'registration_id',
        'password',
        'unique_code',
    ];

    public function registration()
    {
        return $this->belongsTo(Registration::class);
    }
}