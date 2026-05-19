<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Member extends Model
{
    protected $fillable = [
        'mosque_id',
        'name',
        'phone',
        'address',
        'nic'
    ];
}