// src/app/admin/banner/page.tsx
'use client';
import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Trash2, Edit, PlusCircle, Megaphone } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

type Banner = {
    id: number;
    text: string;
    type: 'info' | 'discount' | 'warning';
    active: boolean;
};

const initialBanners: Banner[] = [
    { id: 1, text: '🎉 Special 20% discount on all PC products this week!', type: 'discount', active: true },
    { id: 2, text: '📢 We will be undergoing scheduled maintenance this Sunday.', type: 'warning', active: false },
    { id: 3, text: '✨ New iOS products have just been added to our store!', type: 'info', active: true },
];

export default function AdminBannerPage() {
    const [banners, setBanners] = useState<Banner[]>(initialBanners);
    const [bannerText, setBannerText] = useState('');
    const [bannerType, setBannerType] = useState<'info' | 'discount' | 'warning'>('info');
    const { toast } = useToast();

    const handleAddBanner = () => {
        if (!bannerText) {
            toast({
                title: "Error",
                description: "Banner text cannot be empty.",
                variant: "destructive",
            });
            return;
        }
        const newBanner: Banner = {
            id: Date.now(),
            text: bannerText,
            type: bannerType,
            active: false,
        };
        setBanners(prev => [...prev, newBanner]);
        setBannerText('');
        toast({
            title: "Banner Added",
            description: "The new banner has been successfully created.",
        });
    };
    
    const handleDeleteBanner = (id: number) => {
        setBanners(prev => prev.filter(b => b.id !== id));
        toast({
            title: "Banner Deleted",
            variant: "destructive"
        });
    };

    const handleToggleActive = (id: number) => {
        setBanners(prev =>
            prev.map(banner =>
                banner.id === id ? { ...banner, active: !banner.active } : banner
            )
        );
         toast({
            title: "Status Updated",
            description: `Banner status has been changed.`,
        });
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
                     <Button onClick={handleAddBanner} className="mt-4">
                        <PlusCircle className="mr-2 h-4 w-4" /> Add Banner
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
                            {banners.map((banner) => (
                                <TableRow key={banner.id}>
                                    <TableCell className="font-medium max-w-sm truncate">{banner.text}</TableCell>
                                    <TableCell>
                                        <Badge variant="outline" className={cn(
                                            banner.type === 'info' && 'border-blue-500 text-blue-500',
                                            banner.type === 'discount' && 'border-green-500 text-green-500',
                                            banner.type === 'warning' && 'border-yellow-500 text-yellow-500',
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
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    );
}
