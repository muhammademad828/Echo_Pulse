<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class AirQualityHistory extends Model
{
    use HasFactory;

    protected $table = 'air_quality_history';

    protected $fillable = [
        'user_id',
        'city_name',
        'latitude',
        'longitude',
        'aqi',
        'pm25',
        'pm10',
        'co',
        'no2',
        'o3',
        'so2',
        'measured_at',
    ];

    protected $casts = [
        'latitude' => 'decimal:7',
        'longitude' => 'decimal:7',
        'pm25' => 'decimal:2',
        'pm10' => 'decimal:2',
        'co' => 'decimal:2',
        'no2' => 'decimal:2',
        'o3' => 'decimal:2',
        'so2' => 'decimal:2',
        'measured_at' => 'datetime',
    ];

    /**
     * Get the user that owns the history record.
     */
    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }
}
