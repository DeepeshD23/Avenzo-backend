<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // User::factory()->create([
        //     'name' => 'Admin',
        //     'email' => 'admin@admin.com',
        // ]);

        // Create Admin user if it does not exist
        if (!\App\Models\User::where('email', 'admin@admin.com')->exists()) {
            \App\Models\User::create([
                'name' => 'Admin',
                'email' => 'admin@admin.com',
                'password' => bcrypt('password'),
            ]);
        }

        // Add Mock Leads
        \App\Models\Lead::create([
            'name' => 'Amit Sharma',
            'email' => 'amit.sharma@tcs.com',
            'phone' => '+91 98765 43210',
            'company' => 'Tata Consultancy Services',
            'service' => 'payroll',
            'message' => 'Looking to automate our monthly payroll processing for a team of 45 employees. Currently, it takes us 4 days each month.',
            'employees' => 45,
            'created_at' => now()->subDays(6),
        ]);

        \App\Models\Lead::create([
            'name' => 'Rohan Mehta',
            'email' => 'rohan@mehtatech.io',
            'phone' => '+91 91234 56789',
            'company' => 'Mehta Technologies',
            'service' => 'crm',
            'message' => 'Need a custom CRM integration to sync with our client onboarding pipeline. Prefer using Tailwind CSS and React.',
            'employees' => 18,
            'created_at' => now()->subDays(3),
        ]);

        \App\Models\Lead::create([
            'name' => 'Priya Patel',
            'email' => 'priya@swiggy.in',
            'phone' => '+91 88888 77777',
            'company' => 'Food Delivery Corp',
            'service' => 'ai-solutions',
            'message' => 'Interested in integrating AI chatbot agents for customer support routing. Team size is around 150 members.',
            'employees' => 150,
            'created_at' => now()->subHours(8),
        ]);

        \App\Models\Lead::create([
            'name' => 'John Watson',
            'email' => 'watson@sherlock.uk',
            'phone' => '+44 7911 123456',
            'company' => 'Baker Street Consulting',
            'service' => 'saas',
            'message' => 'Building a multi-tenant SaaS application. We need help setting up the database layer, multi-tenancy routing, and Laravel backend.',
            'employees' => 12,
            'created_at' => now()->subMinutes(30),
        ]);
    }
}
