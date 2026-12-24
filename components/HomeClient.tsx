'use client';

import { useMemo, useState } from 'react';
import HeroSection from '@/components/HeroSection';
import AdvisorySection from '@/components/AdvisorySection';
import PropertyShowcase, {
  type CategoryFilter,
  type SortOrder,
} from '@/components/PropertyShowcase';
import { PROPERTIES } from '@/lib/properties';

export default function HomeClient() {
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>('todos');
  const [locationFilter, setLocationFilter] = useState<string>('todas');
  const [sortOrder, setSortOrder] = useState<SortOrder>('padrao');
  const [searchText, setSearchText] = useState<string>('');

  const filteredProperties = useMemo(() => {
    const query = searchText.trim().toLowerCase();

    const list = PROPERTIES.filter((item) => {
      if (categoryFilter !== 'todos' && item.category !== categoryFilter) {
        return false;
      }
      if (locationFilter !== 'todas' && item.locationGroup !== locationFilter) {
        return false;
      }
      if (query.length > 0) {
        const haystack = [
          item.title,
          item.locationDetail,
          item.summary,
          item.categoryLabel,
          item.areaDisplay,
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(query)) {
          return false;
        }
      }
      return true;
    });

    if (sortOrder === 'caro-barato') {
      return [...list].sort((a, b) => b.priceNumeric - a.priceNumeric);
    }
    if (sortOrder === 'barato-caro') {
      return [...list].sort((a, b) => a.priceNumeric - b.priceNumeric);
    }
    return list;
  }, [categoryFilter, locationFilter, sortOrder, searchText]);

  const handleQuickSearch = (query: string, category: CategoryFilter) => {
    setCategoryFilter(category);
    setSearchText(query);
    setLocationFilter('todas');
    const target = document.getElementById('imoveis');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleResetFilters = () => {
    setCategoryFilter('todos');
    setLocationFilter('todas');
    setSortOrder('padrao');
    setSearchText('');
  };

  return (
    <>
      <HeroSection
        selectedCategory={categoryFilter}
        onCategoryChange={setCategoryFilter}
        onQuickSearch={handleQuickSearch}
      />
      <AdvisorySection />
      <PropertyShowcase
        properties={filteredProperties}
        categoryFilter={categoryFilter}
        locationFilter={locationFilter}
        sortOrder={sortOrder}
        searchText={searchText}
        onCategoryChange={setCategoryFilter}
        onLocationChange={setLocationFilter}
        onSortChange={setSortOrder}
        onSearchChange={setSearchText}
        onResetFilters={handleResetFilters}
      />
    </>
  );
}
