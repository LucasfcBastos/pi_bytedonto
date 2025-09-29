<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Professional extends Model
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