'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import api from '@/services/api';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { propertyCategories } from '@/constants/locations';
import { toast } from 'sonner';
import { UploadCloud } from 'lucide-react';

const partnerSchema = z.object({
  ownerName: z.string().min(2, 'Name is required'),
  email: z.string().email('Invalid email'),
  phone: z.string().min(10, 'Valid phone required'),
  propertyName: z.string().min(2, 'Property name is required'),
  propertyAddress: z.string().min(5, 'Address is required'),
  state: z.string().min(2, 'State is required'),
  city: z.string().min(2, 'City is required'),
  pincode: z.string().optional(),
  propertyType: z.string().min(1, 'Property type is required'),
  bedrooms: z.coerce.number().min(1, 'At least 1 bedroom'),
  bathrooms: z.coerce.number().min(1, 'At least 1 bathroom'),
  maxGuests: z.coerce.number().min(1, 'At least 1 guest'),
  pricePerNight: z.coerce.number().min(1, 'Price is required'),
  description: z.string().min(20, 'Please provide a detailed description'),
});

type PartnerFormValues = z.infer<typeof partnerSchema>;

export default function PartnerPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [files, setFiles] = useState<File[]>([]);

  const form = useForm<PartnerFormValues>({
    resolver: zodResolver(partnerSchema),
    defaultValues: {
      ownerName: '',
      email: '',
      phone: '',
      propertyName: '',
      propertyAddress: '',
      state: '',
      city: '',
      pincode: '',
      propertyType: '',
      bedrooms: 1,
      bathrooms: 1,
      maxGuests: 2,
      pricePerNight: 0,
      description: '',
    },
  });

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setFiles(Array.from(e.target.files));
    }
  };

  const onSubmit = async (data: PartnerFormValues) => {
    if (files.length === 0) {
      toast.error('Please upload at least one image of the property.');
      return;
    }

    setIsSubmitting(true);
    try {
      const formData = new FormData();
      Object.entries(data).forEach(([key, value]) => {
        formData.append(key, value.toString());
      });
      
      files.forEach((file) => {
        formData.append('images', file);
      });

      await api.post('/partner', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      
      toast.success('Application submitted successfully! Our team will contact you soon.');
      form.reset();
      setFiles([]);
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Failed to submit application. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="pt-24 pb-20 min-h-screen bg-background">
      <div className="container mx-auto px-4 md:px-6">
        
        <div className="text-center max-w-3xl mx-auto mb-16 pt-8">
          <span className="text-gold-500 font-medium tracking-[0.2em] uppercase text-sm mb-3 block">
            Partner With Us
          </span>
          <h1 className="text-4xl md:text-5xl font-playfair font-bold text-foreground mb-6">
            List Your Extraordinary Property
          </h1>
          <p className="text-muted-foreground text-lg text-balance">
            Join the Lunara Studio collection. We curate the finest luxury properties across India, providing discerning travelers with unparalleled experiences.
          </p>
        </div>

        <div className="max-w-4xl mx-auto bg-card p-8 md:p-12 rounded-3xl border border-border shadow-xl">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              
              {/* Owner Details */}
              <div>
                <h3 className="font-playfair text-2xl font-semibold mb-6 pb-2 border-b border-border">
                  Personal Information
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <FormField control={form.control} name="ownerName" render={({ field }) => (
                    <FormItem><FormLabel>Full Name</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                  )} />
                  <FormField control={form.control} name="email" render={({ field }) => (
                    <FormItem><FormLabel>Email Address</FormLabel><FormControl><Input type="email" {...field} /></FormControl><FormMessage /></FormItem>
                  )} />
                  <FormField control={form.control} name="phone" render={({ field }) => (
                    <FormItem><FormLabel>Phone Number</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                  )} />
                </div>
              </div>

              {/* Property Details */}
              <div>
                <h3 className="font-playfair text-2xl font-semibold mb-6 pb-2 border-b border-border mt-10">
                  Property Information
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <FormField control={form.control} name="propertyName" render={({ field }) => (
                    <FormItem><FormLabel>Property Name</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                  )} />
                  <FormField control={form.control} name="propertyType" render={({ field }) => (
                    <FormItem>
                      <FormLabel>Property Type</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger><SelectValue placeholder="Select type" /></SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {propertyCategories.map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )} />
                </div>
                
                <div className="grid grid-cols-1 gap-6 mb-6">
                  <FormField control={form.control} name="propertyAddress" render={({ field }) => (
                    <FormItem><FormLabel>Address</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                  )} />
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                  <FormField control={form.control} name="city" render={({ field }) => (
                    <FormItem><FormLabel>City</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                  )} />
                  <FormField control={form.control} name="state" render={({ field }) => (
                    <FormItem><FormLabel>State</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                  )} />
                  <FormField control={form.control} name="pincode" render={({ field }) => (
                    <FormItem><FormLabel>Pincode</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                  )} />
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-6">
                  <FormField control={form.control} name="bedrooms" render={({ field }) => (
                    <FormItem><FormLabel>Bedrooms</FormLabel><FormControl><Input type="number" {...field} /></FormControl><FormMessage /></FormItem>
                  )} />
                  <FormField control={form.control} name="bathrooms" render={({ field }) => (
                    <FormItem><FormLabel>Bathrooms</FormLabel><FormControl><Input type="number" {...field} /></FormControl><FormMessage /></FormItem>
                  )} />
                  <FormField control={form.control} name="maxGuests" render={({ field }) => (
                    <FormItem><FormLabel>Max Guests</FormLabel><FormControl><Input type="number" {...field} /></FormControl><FormMessage /></FormItem>
                  )} />
                  <FormField control={form.control} name="pricePerNight" render={({ field }) => (
                    <FormItem><FormLabel>Expected Price (₹)</FormLabel><FormControl><Input type="number" {...field} /></FormControl><FormMessage /></FormItem>
                  )} />
                </div>

                <div className="mb-6">
                  <FormField control={form.control} name="description" render={({ field }) => (
                    <FormItem>
                      <FormLabel>Property Description</FormLabel>
                      <FormControl><Textarea className="min-h-[120px]" {...field} /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )} />
                </div>

                {/* File Upload */}
                <div>
                  <FormLabel className="mb-4 block">Property Images</FormLabel>
                  <label className="flex flex-col items-center justify-center w-full h-48 border-2 border-border border-dashed rounded-xl cursor-pointer bg-muted/30 hover:bg-muted transition-colors">
                    <div className="flex flex-col items-center justify-center pt-5 pb-6">
                      <UploadCloud className="w-10 h-10 mb-3 text-muted-foreground" />
                      <p className="mb-2 text-sm text-muted-foreground"><span className="font-semibold">Click to upload</span> or drag and drop</p>
                      <p className="text-xs text-muted-foreground">PNG, JPG or WEBP (Max. 5MB per file)</p>
                    </div>
                    <input type="file" className="hidden" multiple accept="image/*" onChange={handleFileChange} />
                  </label>
                  {files.length > 0 && (
                    <p className="text-sm text-muted-foreground mt-3 text-right">{files.length} file(s) selected</p>
                  )}
                </div>
              </div>

              <div className="pt-6">
                <Button 
                  type="submit" 
                  size="lg" 
                  className="w-full bg-gold-500 hover:bg-gold-600 text-black font-semibold h-14 text-lg"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? 'Submitting Application...' : 'Submit Partnership Application'}
                </Button>
                <p className="text-center text-sm text-muted-foreground mt-4">
                  By submitting, you agree to our Partnership Terms and Conditions.
                </p>
              </div>
            </form>
          </Form>
        </div>
      </div>
    </div>
  );
}
