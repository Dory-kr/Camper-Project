'use client';

import { useState } from 'react';
import { useInfiniteQuery, useQuery } from '@tanstack/react-query';
import { fetchCampers, fetchFilters } from '@/lib/api';
import { DEFAULT_OPTIONS, toOptions } from '@/lib/labels';
import type { Filters } from '@/lib/types';
import CamperCard from './CamperCard';
import EmptyState from './EmptyState';
import FiltersPanel from './FiltersPanel';
import Loader from './Loader';

const EMPTY: Filters = { location: '', form: '', engine: '', transmission: '' };

export default function CatalogView() {
  const [draft, setDraft] = useState<Filters>(EMPTY);
  const [filters, setFilters] = useState<Filters>(EMPTY);

  const { data: available } = useQuery({
    queryKey: ['filters'],
    queryFn: fetchFilters,
    staleTime: Infinity,
  });

  const { data, isLoading, isError, error, fetchNextPage, hasNextPage, isFetchingNextPage } =
    useInfiniteQuery({
      queryKey: ['campers', filters],
      queryFn: ({ pageParam }) => fetchCampers(pageParam, filters),
      initialPageParam: 1,
      getNextPageParam: (lastPage) =>
        lastPage.page < lastPage.totalPages ? lastPage.page + 1 : undefined,
    });

  const campers = data?.pages.flatMap((p) => p.campers) ?? [];
  const clear = () => {
    setDraft(EMPTY);
    setFilters(EMPTY);
  };

  return (
    <div className="container catalog">
      <aside className="catalog__aside">
        <FiltersPanel
          value={draft}
          forms={toOptions(available?.forms, DEFAULT_OPTIONS.forms)}
          engines={toOptions(available?.engines, DEFAULT_OPTIONS.engines)}
          transmissions={toOptions(available?.transmissions, DEFAULT_OPTIONS.transmissions)}
          onChange={setDraft}
          onSearch={() => setFilters(draft)}
          onClear={clear}
        />
      </aside>

      <section className="catalog__main">
        {isError && (
          <p className="message message--error">
            Failed to load campers{error instanceof Error ? `: ${error.message}` : ''}
          </p>
        )}
        {!isLoading && !isError && campers.length === 0 && <EmptyState onClear={clear} />}
        {campers.length > 0 && (
          <>
            <ul className="cards">
              {campers.map((c) => (
                <CamperCard key={c.id} camper={c} />
              ))}
            </ul>
            {hasNextPage && (
              <button
                type="button"
                className="btn btn--outline load-more"
                disabled={isFetchingNextPage}
                onClick={() => fetchNextPage()}
              >
                Load more
              </button>
            )}
          </>
        )}
      </section>

      {(isLoading || isFetchingNextPage) && <Loader />}
    </div>
  );
}