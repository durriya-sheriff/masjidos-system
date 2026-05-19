<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\MemberController;

Route::get('/api/members', [MemberController::class, 'index']);
Route::post('/api/members', [MemberController::class, 'store']);
Route::put('/api/members/{id}', [MemberController::class, 'update']);
Route::delete('/api/members/{id}', [MemberController::class, 'destroy']);

Route::get('/', function () {
    return view('welcome');
});
