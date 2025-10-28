"use Client"

import React from "react";
import Registration from "@/components/Registration"

export default function Home () {
    return (
        <div className="min-h-screen flex items-center justify-center bg-slate-50 p-6">
            <div className="w-full max-w-xl bg-white rounded-lg shadow-md p-8">
                <Registration />
            </div>
        </div>
    );
}