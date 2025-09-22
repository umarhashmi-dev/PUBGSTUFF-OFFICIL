// src/app/admin/suggestions/page.tsx
'use client';
import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';
import { MoreHorizontal, Eye, Trash2, Pencil, CheckCircle, Lightbulb } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogTrigger } from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';

// Mock data for user suggestions
const initialSuggestionsData = [
  {
    id: 'sug_1',
    user: {
      name: 'Alice Johnson',
      email: 'alice.j@example.com',
      avatarUrl: 'https://picsum.photos/seed/4/40/40',
    },
    title: 'Add a Dark Mode feature',
    details: 'It would be great if the website had a dark mode option. It would be easier on the eyes, especially at night. Many modern websites have this feature now.',
    date: '2024-05-21',
    status: 'New'
  },
  {
    id: 'sug_2',
    user: {
      name: 'John Doe',
      email: 'john.doe@example.com',
      avatarUrl: 'https://picsum.photos/seed/1/40/40',
    },
    title: 'More payment options',
    details: 'Please consider adding more payment options like JazzCash or Easypaisa. It would be more convenient for users in Pakistan.',
    date: '2024-05-19',
    status: 'Under Review'
  },
  {
    id: 'sug_3',
    user: {
      name: 'Jane Smith',
      email: 'jane.smith@example.com',
      avatarUrl: 'https://picsum.photos/seed/2/40/40',
    },
    title: 'Product filtering improvements',
    details: 'The product filtering on the category pages could be improved. Adding filters for price range and popularity would be very helpful.',
    date: '2024-05-15',
    status: 'Implemented'
  },
];

type Suggestion = typeof initialSuggestionsData[0];

export default function AdminSuggestionsPage() {
    const [suggestions, setSuggestions] = useState<Suggestion[]>(initialSuggestionsData);
    const { toast } = useToast();

    const handleStatusChange = (id: string, newStatus: 'Under Review' | 'Implemented') => {
        setSuggestions(prevSuggestions =>
            prevSuggestions.map(suggestion =>
                suggestion.id === id ? { ...suggestion, status: newStatus } : suggestion
            )
        );
        toast({
            title: "Status Updated",
            description: `Suggestion ${id} has been marked as ${newStatus}.`,
        });
    };
    
    const handleDelete = (id: string) => {
        setSuggestions(prevSuggestions => prevSuggestions.filter(suggestion => suggestion.id !== id));
        toast({
            title: "Suggestion Deleted",
            description: `Suggestion ${id} has been successfully deleted.`,
            variant: "destructive"
        });
    }

    return (
        <div>
            <div className="mb-4">
                <h2 className="text-2xl font-bold tracking-tight">Suggestions</h2>
                <p className="text-muted-foreground">View and manage user-submitted suggestions.</p>
            </div>
            <Card>
                <CardHeader>
                    <CardTitle>User Suggestions</CardTitle>
                    <CardDescription>A list of all submitted suggestions from your users.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>User</TableHead>
                                <TableHead>Title</TableHead>
                                <TableHead className="hidden md:table-cell">Date</TableHead>
                                <TableHead className="hidden sm:table-cell">Status</TableHead>
                                <TableHead>
                                    <span className="sr-only">Actions</span>
                                </TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {suggestions.length > 0 ? (
                                suggestions.map((suggestion) => (
                                    <TableRow key={suggestion.id}>
                                        <TableCell>
                                            <div className="flex items-center gap-3">
                                                <Avatar className="hidden h-9 w-9 sm:flex">
                                                    <AvatarImage src={suggestion.user.avatarUrl} alt={suggestion.user.name} data-ai-hint="person portrait" />
                                                    <AvatarFallback>{suggestion.user.name.charAt(0)}</AvatarFallback>
                                                </Avatar>
                                                <div>
                                                    <p className="font-medium">{suggestion.user.name}</p>
                                                    <p className="text-xs text-muted-foreground">{suggestion.user.email}</p>
                                                </div>
                                            </div>
                                        </TableCell>
                                        <TableCell className="font-medium max-w-xs truncate">{suggestion.title}</TableCell>
                                        <TableCell className="hidden md:table-cell">{suggestion.date}</TableCell>
                                        <TableCell className="hidden sm:table-cell">
                                            <Badge variant={
                                                suggestion.status === 'Implemented' ? 'default' : suggestion.status === 'Under Review' ? 'secondary' : 'destructive'
                                            } className={
                                                suggestion.status === 'Implemented' ? 'bg-green-100 text-green-800' : suggestion.status === 'Under Review' ? 'bg-yellow-100 text-yellow-800' : 'bg-blue-100 text-blue-800'
                                            }>
                                                {suggestion.status}
                                            </Badge>
                                        </TableCell>
                                        <TableCell>
                                            <Dialog>
                                                <DropdownMenu>
                                                    <DropdownMenuTrigger asChild>
                                                        <Button aria-haspopup="true" size="icon" variant="ghost">
                                                            <MoreHorizontal className="h-4 w-4" />
                                                            <span className="sr-only">Toggle menu</span>
                                                        </Button>
                                                    </DropdownMenuTrigger>
                                                    <DropdownMenuContent align="end">
                                                        <DropdownMenuLabel>Actions</DropdownMenuLabel>
                                                        <DialogTrigger asChild>
                                                            <DropdownMenuItem>
                                                                <Eye className="mr-2 h-4 w-4" />
                                                                View Details
                                                            </DropdownMenuItem>
                                                        </DialogTrigger>
                                                        <DropdownMenuSeparator />
                                                        <DropdownMenuItem onClick={() => handleStatusChange(suggestion.id, 'Under Review')}>
                                                            <Pencil className="mr-2 h-4 w-4" />
                                                            Under Review
                                                        </DropdownMenuItem>
                                                        <DropdownMenuItem onClick={() => handleStatusChange(suggestion.id, 'Implemented')}>
                                                            <CheckCircle className="mr-2 h-4 w-4" />
                                                            Implemented
                                                        </DropdownMenuItem>
                                                        <DropdownMenuSeparator />
                                                        <DropdownMenuItem className="text-red-600" onClick={() => handleDelete(suggestion.id)}>
                                                            <Trash2 className="mr-2 h-4 w-4" />
                                                            Delete
                                                        </DropdownMenuItem>
                                                    </DropdownMenuContent>
                                                </DropdownMenu>
                                                <DialogContent>
                                                    <DialogHeader>
                                                        <DialogTitle>{suggestion.title}</DialogTitle>
                                                        <DialogDescription>
                                                            Full suggestion details from {suggestion.user.name}.
                                                        </DialogDescription>
                                                    </DialogHeader>
                                                    <div className="py-4 space-y-4">
                                                        <div className="flex items-center gap-4">
                                                            <Avatar>
                                                                <AvatarImage src={suggestion.user.avatarUrl} alt={suggestion.user.name} />
                                                                <AvatarFallback>{suggestion.user.name.charAt(0)}</AvatarFallback>
                                                            </Avatar>
                                                            <div>
                                                                <p className="font-semibold">{suggestion.user.name}</p>
                                                                <p className="text-sm text-muted-foreground">{suggestion.user.email}</p>
                                                            </div>
                                                        </div>
                                                        <div className="text-sm text-muted-foreground">
                                                            <p><strong>Date:</strong> {suggestion.date}</p>
                                                            <p><strong>Status:</strong> {suggestion.status}</p>
                                                        </div>
                                                        <div className="p-4 bg-gray-50 rounded-md border">
                                                            <h4 className="font-semibold mb-2">Details</h4>
                                                            <p className="text-sm text-gray-700">{suggestion.details}</p>
                                                        </div>
                                                    </div>
                                                </DialogContent>
                                            </Dialog>
                                        </TableCell>
                                    </TableRow>
                                ))
                            ) : (
                                <TableRow>
                                    <TableCell colSpan={5} className="text-center">No suggestions found.</TableCell>
                                </TableRow>
                            )}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    );
}
