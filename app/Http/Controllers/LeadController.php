<?php

namespace App\Http\Controllers;

use App\Models\Lead;
use Illuminate\Http\Request;
use Inertia\Inertia;

class LeadController extends Controller
{
    public function index()
    {
        $leads = Lead::orderBy('created_at', 'desc')->get();
        
        // Calculate some stats
        $totalLeads = $leads->count();
        
        $leadsThisWeek = Lead::where('created_at', '>=', now()->subDays(7))->count();
        
        $avgTeamSize = (int) round($leads->whereNotNull('employees')->avg('employees'));
        
        // Get service distribution counts
        $serviceDistribution = $leads->groupBy('service')->map(function ($items) {
            return $items->count();
        });

        return Inertia::render('Dashboard', [
            'leads' => $leads,
            'stats' => [
                'totalLeads' => $totalLeads,
                'leadsThisWeek' => $leadsThisWeek,
                'avgTeamSize' => $avgTeamSize,
                'serviceDistribution' => $serviceDistribution,
            ]
        ]);
    }

    public function destroy(Lead $lead)
    {
        $lead->delete();
        return redirect()->back()->with('message', 'Lead deleted successfully.');
    }
}
