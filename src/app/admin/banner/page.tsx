
// src/app/admin/banner/page.tsx
'use client';
import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Trash2, Edit, PlusCircle, Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import type { Banner } from '@/context/BannerContext';
import { supabase } from '@/lib/supabase';

export default function AdminBannerPage() {
    const [banners, setBanners] = useState<Banner[]>([]);
    const [bannerText, setBannerText] = useState('');
    const [bannerType, setBannerType] = useState<'info' | 'discount' | 'warning'>('info');
    const { toast } = useToast();
    const [isLoading, setIsLoading] = useState(true);
    const [isAdding, setIsAdding] = useState(false);

    const fetchBanners = async () => {
        setIsLoading(true);
        const { data, error } = await supabase.from('banners').select('*').order('created_at', { ascending: false });
        if (error) {
            toast({ title: "Error", description: `Could not fetch banners: ${error.message}`, variant: "destructive" });
        } else {
            setBanners(data);
        }
        setIsLoading(false);
    };
    
    useEffect(() => {
        fetchBanners();
    }, []);

    const handleAddBanner = async () => {
        if (!bannerText) {
            toast({
                title: "Error",
                description: "Banner text cannot be empty.",
                variant: "destructive",
            });
            return;
        }

        setIsAdding(true);

        try {
            const { data: sessionData, error: sessionError } = await supabase.auth.getSession();
            if (sessionError || !sessionData.session) {
                // This will be caught by the function, but it's good practice to check client-side too.
                throw new Error("You must be logged in to create a banner.");
            }

            const { data, error } = await supabase.functions.invoke('create-banner', {
                headers: {
                    'Authorization': `Bearer ${sessionData.session.access_token}`
                },
                body: { text: bannerText, type: bannerType },
            });

            if (error) {
                // This will catch errors from the function invocation itself (e.g., network issues)
                // or errors thrown by the function.
                throw error;
            }

            // The function returns the newly created banner object on success.
            if (data) {
                // Add the new banner to the top of the list for immediate UI update.
                setBanners(prevBanners => [data, ...prevBanners]);
                setBannerText(''); // Reset input field
                toast({
                    title: "Banner Added",
                    description: "The new banner has been successfully created.",
                });
            } else {
                // Fallback in case the function doesn't return data as expected.
                throw new Error("Function did not return the new banner.");
            }

        } catch (error: any) {
             const errorMessage = error.message || (error.context?.error_description) || "An unknown error occurred.";
             toast({ title: "Error", description: `Could not add banner: ${errorMessage}`, variant: "destructive" });
        } finally {
            setIsAdding(false);
        }
    };
    
    const handleDeleteBanner = async (id: number) => {
        const originalBanners = banners;
        setBanners(banners.filter(b => b.id !== id));
        
        const { error } = await supabase.from('banners').delete().eq('id', id);
        
        if (error) {
            toast({ title: "Error", description: `Could not delete banner: ${error.message}`, variant: "destructive" });
            setBanners(originalBanners);
        } else {
            toast({ title: "Banner Deleted", variant: "destructive" });
        }
    };

    const handleToggleActive = async (id: number) => {
        const banner = banners.find(b => b.id === id);
        if (!banner) return;

        const originalBanners = banners;
        const newStatus = !banner.active;
        setBanners(banners.map(b => b.id === id ? { ...b, active: newStatus } : b));
        
        const { error } = await supabase
            .from('banners')
            .update({ active: newStatus })
            .eq('id', id);

        if (error) {
            toast({ title: "Error", description: `Could not update status: ${error.message}`, variant: "destructive" });
            setBanners(originalBanners);
        } else {
             toast({
                title: "Status Updated",
                description: `Banner status has been changed.`,
            });
        }
    };

    return (
        <div className="space-y-6">
            <div>
                <h2 className="text-2xl font-bold tracking-tight">Banner Management</h2>
                <p className="text-muted-foreground">Create and manage sitewide announcement banners.</p>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Create New Banner</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="md:col-span-2 space-y-2">
                            <Label htmlFor="banner-text">Banner Text</Label>
                            <Input
                                id="banner-text"
                                placeholder="e.g., Special discount this weekend!"
                                value={bannerText}
                                onChange={(e) => setBannerText(e.target.value)}
                            />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="banner-type">Banner Type</Label>
                             <Select onValueChange={(value: 'info' | 'discount' | 'warning') => setBannerType(value)} defaultValue={bannerType}>
                                <SelectTrigger id="banner-type">
                                    <SelectValue placeholder="Select type" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="info">Info</SelectItem>
                                    <SelectItem value="discount">Discount</SelectItem>
                                    <SelectItem value="warning">Warning</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                    </div>
                     <Button onClick={handleAddBanner} className="mt-4" disabled={isAdding}>
                        {isAdding && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                        {isAdding ? 'Adding...' : 'Add Banner'}
                    </Button>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Current Banners</CardTitle>
                    <CardDescription>Manage your existing banners here. Multiple active banners will rotate.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Text</TableHead>
                                <TableHead>Type</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead className="text-right">Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                             {isLoading ? (
                                <TableRow>
                                    <TableCell colSpan={4}>
                                        <div className="flex justify-center items-center py-8">
                                            <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
                                        </div>
                                    </TableCell>
                                </TableRow>
                            ) : banners.length > 0 ? (
                                banners.map((banner) => (
                                    <TableRow key={banner.id}>
                                        <TableCell className="font-medium max-w-sm truncate">{banner.text}</TableCell>
                                        <TableCell>
                                            <Badge variant="outline" className={cn(
                                                "font-semibold",
                                                banner.type === 'info' && 'bg-blue-100 text-blue-800 border-blue-200',
                                                banner.type === 'discount' && 'bg-green-100 text-green-800 border-green-200',
                                                banner.type === 'warning' && 'bg-yellow-100 text-yellow-800 border-yellow-200',
                                            )}>
                                                {banner.type}
                                            </Badge>
                                        </TableCell>
                                        <TableCell>
                                            <Switch
                                                checked={banner.active}
                                                onCheckedChange={() => handleToggleActive(banner.id)}
                                                aria-label={`Activate banner: ${banner.text}`}
                                            />
                                        </TableCell>
                                        <TableCell className="text-right">
                                            <Button variant="ghost" size="icon" disabled>
                                                <Edit className="h-4 w-4" />
                                            </Button>
                                            <Button variant="ghost" size="icon" onClick={() => handleDeleteBanner(banner.id)} className="text-red-500 hover:text-red-600">
                                                <Trash2 className="h-4 w-4" />
                                            </Button>
                                        </TableCell>
                                    </TableRow>
                                ))
                            ) : (
                                <TableRow>
                                    <TableCell colSpan={4} className="text-center">
                                        No banners found. Create one above to get started.
                                    </TableCell>
                                </TableRow>
                            )}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    );
}
