'use client';

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { Property } from '@/types/property';
import api from '@/services/api';
import PropertyCard from '@/components/properties/PropertyCard';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Search, SlidersHorizontal, MapPin, X } from 'lucide-react';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { propertyCategories, popularDestinations } from '@/constants/locations';
import { amenitiesList } from '@/constants/amenities';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Skeleton } from '@/components/ui/skeleton';

function PropertyListingContent() {
  const searchParams = useSearchParams();
  const [properties, setProperties] = useState<Property[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [total, setTotal] = useState(0);

  // Filters State
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState(searchParams.get('category') || 'all');
  const [stateParam, setStateParam] = useState(searchParams.get('state') || 'all');
  const [sort, setSort] = useState('-createdAt');
  
  // Advanced Filters State (Sheet)
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [bedrooms, setBedrooms] = useState('any');
  const [selectedAmenities, setSelectedAmenities] = useState<string[]>([]);
  
  const [isFilterSheetOpen, setIsFilterSheetOpen] = useState(false);

  const fetchProperties = async () => {
    setIsLoading(true);
    try {
      const params = new URLSearchParams();
      if (search) params.append('search', search);
      if (category && category !== 'all') params.append('category', category);
      if (stateParam && stateParam !== 'all') params.append('state', stateParam);
      if (sort) params.append('sort', sort);
      if (minPrice) params.append('minPrice', minPrice);
      if (maxPrice) params.append('maxPrice', maxPrice);
      if (bedrooms && bedrooms !== 'any') params.append('bedrooms', bedrooms);
      if (selectedAmenities.length > 0) params.append('amenities', selectedAmenities.join(','));
      
      const { data } = await api.get(`/properties?${params.toString()}`);
      setProperties(data.data.properties);
      setTotal(data.data.pagination.total);
    } catch (error) {
      console.error('Failed to fetch properties', error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchProperties();
  }, [category, stateParam, sort]); // Fetch on quick filter change

  const applyAdvancedFilters = () => {
    setIsFilterSheetOpen(false);
    fetchProperties();
  };

  const clearFilters = () => {
    setSearch('');
    setCategory('all');
    setStateParam('all');
    setMinPrice('');
    setMaxPrice('');
    setBedrooms('any');
    setSelectedAmenities([]);
    setSort('-createdAt');
    // Need to trigger fetch after state updates, but useEffect will handle category/state.
    // If they were already 'all', it won't trigger, so we explicitly call fetchProperties after a tiny delay
    setTimeout(fetchProperties, 50);
  };

  const toggleAmenity = (amenityId: string) => {
    setSelectedAmenities(prev => 
      prev.includes(amenityId) 
        ? prev.filter(id => id !== amenityId)
        : [...prev, amenityId]
    );
  };

  return (
    <div className="pt-24 pb-16 min-h-screen bg-background">
      {/* Search Header */}
      <div className="bg-primary text-primary-foreground py-12 md:py-16 mb-8">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h1 className="text-3xl md:text-5xl font-playfair font-bold mb-6 text-white">
            Find Your Luxury Escape
          </h1>
          
          <div className="max-w-4xl mx-auto flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" size={20} />
              <Input 
                placeholder="Search destinations, property names..." 
                className="h-14 pl-12 pr-4 rounded-full bg-white text-black border-none text-base"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && fetchProperties()}
              />
            </div>
            <Button 
              size="lg" 
              className="h-14 rounded-full bg-gold-500 hover:bg-gold-600 text-black px-8 font-semibold w-full md:w-auto"
              onClick={fetchProperties}
            >
              Search
            </Button>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-6">
        {/* Quick Filters */}
        <div className="flex flex-col gap-4 mb-8">
          <div className="flex flex-wrap items-center gap-3">
            <Select value={stateParam} onValueChange={(value) => setStateParam(value ?? 'all')}>
              <SelectTrigger className="w-full sm:w-[160px] h-10 bg-card">
                <MapPin className="w-4 h-4 mr-2 text-gold-500" />
                <SelectValue placeholder="Destination" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Destinations</SelectItem>
                {popularDestinations.map(d => (
                  <SelectItem key={d.name} value={d.name}>{d.name}</SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={category} onValueChange={(value) => setCategory(value ?? 'all')}>
              <SelectTrigger className="w-full sm:w-[160px] h-10 bg-card">
                <SelectValue placeholder="Property Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                {propertyCategories.map(c => (
                  <SelectItem key={c} value={c}>{c}</SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Sheet open={isFilterSheetOpen} onOpenChange={setIsFilterSheetOpen}>
              <SheetTrigger asChild>
                <Button variant="outline" className="h-10 gap-2 w-full sm:w-auto">
                  <SlidersHorizontal size={16} />
                  More Filters
                  {(selectedAmenities.length > 0 || minPrice || maxPrice || bedrooms !== 'any') && (
                    <span className="w-2 h-2 rounded-full bg-gold-500 inline-block ml-1" />
                  )}
                </Button>
              </SheetTrigger>
              <SheetContent className="w-full sm:max-w-md overflow-y-auto pb-24">
                <SheetHeader className="mb-6">
                  <SheetTitle className="font-playfair text-2xl">Filters</SheetTitle>
                </SheetHeader>
                
                <div className="space-y-8">
                  {/* Price Range */}
                  <div>
                    <h3 className="font-medium mb-4">Price Range (₹ per night)</h3>
                    <div className="flex items-center gap-4">
                      <div className="flex-1">
                        <Label className="text-xs text-muted-foreground mb-1 block">Min Price</Label>
                        <Input type="number" placeholder="0" value={minPrice} onChange={e => setMinPrice(e.target.value)} />
                      </div>
                      <span className="text-muted-foreground mt-4">-</span>
                      <div className="flex-1">
                        <Label className="text-xs text-muted-foreground mb-1 block">Max Price</Label>
                        <Input type="number" placeholder="Any" value={maxPrice} onChange={e => setMaxPrice(e.target.value)} />
                      </div>
                    </div>
                  </div>

                  {/* Bedrooms */}
                  <div>
                    <h3 className="font-medium mb-4">Bedrooms</h3>
                    <div className="flex flex-wrap gap-2">
                      {['any', '1', '2', '3', '4', '5+'].map(num => (
                        <button
                          key={num}
                          onClick={() => setBedrooms(num)}
                          className={`px-4 py-2 rounded-full border text-sm font-medium transition-colors ${
                            bedrooms === num 
                              ? 'border-gold-500 bg-gold-50 dark:bg-gold-900/20 text-gold-600 dark:text-gold-400' 
                              : 'border-border hover:border-gold-500/50'
                          }`}
                        >
                          {num === 'any' ? 'Any' : num}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Amenities */}
                  <div>
                    <h3 className="font-medium mb-4">Amenities</h3>
                    <div className="grid grid-cols-2 gap-4">
                      {amenitiesList.map(amenity => (
                        <div key={amenity.id} className="flex items-center space-x-2">
                          <Checkbox 
                            id={amenity.id} 
                            checked={selectedAmenities.includes(amenity.label)}
                            onCheckedChange={() => toggleAmenity(amenity.label)}
                          />
                          <Label htmlFor={amenity.id} className="text-sm font-normal cursor-pointer">
                            {amenity.label}
                          </Label>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="absolute bottom-0 left-0 right-0 p-4 bg-background border-t border-border flex gap-4">
                  <Button variant="outline" className="flex-1" onClick={clearFilters}>Clear All</Button>
                  <Button className="flex-1 bg-gold-500 hover:bg-gold-600 text-black" onClick={applyAdvancedFilters}>
                    Show Results
                  </Button>
                </div>
              </SheetContent>
            </Sheet>

            {(search || category !== 'all' || stateParam !== 'all' || selectedAmenities.length > 0 || minPrice || maxPrice || bedrooms !== 'any') && (
              <Button variant="ghost" onClick={clearFilters} className="text-muted-foreground hover:text-destructive h-10 px-2">
                <X size={16} className="mr-1" /> Clear
              </Button>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-sm text-muted-foreground whitespace-nowrap">{total} properties</span>
            <Select value={sort} onValueChange={(value) => setSort(value ?? '-createdAt')}>
              <SelectTrigger className="w-[140px] h-10 bg-card border-none shadow-none text-sm font-medium">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent align="end">
                <SelectItem value="-createdAt">Newest First</SelectItem>
                <SelectItem value="price">Price: Low to High</SelectItem>
                <SelectItem value="-price">Price: High to Low</SelectItem>
                <SelectItem value="-averageRating">Top Rated</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Property Grid */}
        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {[1, 2, 3, 4, 5, 6, 7, 8].map(i => (
              <div key={i} className="flex flex-col space-y-3">
                <Skeleton className="h-[250px] w-full rounded-xl" />
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-4 w-1/2" />
                <Skeleton className="h-10 w-full mt-4" />
              </div>
            ))}
          </div>
        ) : properties.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {properties.map(property => (
              <div key={property._id} className="h-full">
                <PropertyCard property={property} />
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 px-4">
            <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4 text-muted-foreground">
              <Search size={24} />
            </div>
            <h3 className="text-2xl font-playfair font-semibold mb-2">No properties found</h3>
            <p className="text-muted-foreground max-w-md mx-auto mb-6">
              We couldn't find any properties matching your current filters. Try adjusting your search criteria or clearing filters.
            </p>
            <Button onClick={clearFilters} variant="outline" className="border-gold-500 text-gold-600">
              Clear All Filters
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}

export default function PropertiesPage() {
  return (
    <Suspense fallback={<div className="min-h-screen pt-24 pb-16 flex items-center justify-center"><div className="w-8 h-8 border-4 border-gold-500 border-t-transparent rounded-full animate-spin"></div></div>}>
      <PropertyListingContent />
    </Suspense>
  );
}
