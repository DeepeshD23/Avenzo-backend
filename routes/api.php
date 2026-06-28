<?php

use App\Http\Controllers\Api\LeadApiController;
use Illuminate\Support\Facades\Route;

Route::get('/healthz', function () {
    return response()->json(['status' => 'ok']);
});

Route::post('/leads', [LeadApiController::class, 'store']);
Route::post('/roi-calculator', [LeadApiController::class, 'calculateRoi']);
