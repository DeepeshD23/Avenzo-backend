<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Lead;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class LeadApiController extends Controller
{
    public function store(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'name' => 'required|string|min:1',
            'email' => 'required|email',
            'phone' => 'nullable|string',
            'company' => 'nullable|string',
            'service' => 'required|in:payroll,invoice,crm,erp,ai-solutions,saas,laravel,nextjs,ecommerce,enterprise,other',
            'message' => 'nullable|string',
            'employees' => 'nullable|integer',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'error' => 'Invalid input',
                'details' => $validator->errors()
            ], 400);
        }

        $lead = Lead::create($validator->validated());

        return response()->json([
            'id' => $lead->id,
            'message' => "Thank you! We'll be in touch within 24 hours.",
        ], 201);
    }

    public function calculateRoi(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'employees' => 'required|integer|min:1',
            'currentSoftwareCost' => 'required|numeric|min:0',
            'hoursSpentPerMonth' => 'required|numeric|min:0',
            'avgHourlyRate' => 'nullable|numeric|min:0',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'error' => 'Invalid input',
                'details' => $validator->errors()
            ], 400);
        }

        $data = $validator->validated();
        $employees = (int)$data['employees'];
        $currentSoftwareCost = (float)$data['currentSoftwareCost'];
        $hoursSpentPerMonth = (float)$data['hoursSpentPerMonth'];
        $avgHourlyRate = isset($data['avgHourlyRate']) ? (float)$data['avgHourlyRate'] : 500.0;

        $monthlyLaborCost = $hoursSpentPerMonth * $avgHourlyRate;
        $annualLaborCost = $monthlyLaborCost * 12;
        $automationSavingsPercent = 0.72;

        $annualLaborSavings = $annualLaborCost * $automationSavingsPercent;
        $annualSoftwareSavings = $currentSoftwareCost * 12 * 0.35;
        $annualSavings = (int) round($annualLaborSavings + $annualSoftwareSavings);

        $monthlyTimeSaved = (int) round($hoursSpentPerMonth * $automationSavingsPercent);

        $implementationCost = $employees < 50 ? 150000 : ($employees < 200 ? 350000 : 750000);
        
        // Avoid division by zero if annualSavings is 0 (though practically unlikely)
        $annualSavingsForDivision = $annualSavings > 0 ? $annualSavings : 1;
        $roiPercentage = (int) round((($annualSavings - $implementationCost) / $implementationCost) * 100);
        $breakEvenMonths = (int) ceil($implementationCost / ($annualSavingsForDivision / 12));

        $summary = "For a team of {$employees} employees, NexaBuild automation saves ₹" . number_format($annualSavings / 100000, 1) . "L annually — recovering implementation costs in {$breakEvenMonths} months.";

        return response()->json([
            'annualSavings' => $annualSavings,
            'monthlyTimeSaved' => $monthlyTimeSaved,
            'roiPercentage' => $roiPercentage,
            'breakEvenMonths' => $breakEvenMonths,
            'summary' => $summary,
        ]);
    }
}
