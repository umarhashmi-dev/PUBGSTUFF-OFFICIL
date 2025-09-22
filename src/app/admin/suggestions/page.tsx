// src/app/admin/suggestions/page.tsx
'use client';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

export default function AdminSuggestionsPage() {
    return (
        <div>
            <div className="mb-4">
                <h2 className="text-2xl font-bold tracking-tight">Suggestions</h2>
                <p className="text-muted-foreground">View user-submitted suggestions.</p>
            </div>
            <Card>
                <CardHeader>
                    <CardTitle>User Suggestions</CardTitle>
                    <CardDescription>A list of all submitted suggestions.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>User</TableHead>
                                <TableHead>Title</TableHead>
                                <TableHead>Date</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {/* Placeholder for suggestion rows */}
                            <TableRow>
                                <TableCell colSpan={3} className="text-center">No suggestions found.</TableCell>
                            </TableRow>
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    );
}
