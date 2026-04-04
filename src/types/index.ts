/** Shared TypeScript types across the application */

export interface PageProps<
  Params extends Record<string, string> = Record<string, never>,
  SearchParams extends Record<string, string | string[] | undefined> = Record<
    string,
    never
  >,
> {
  params: Promise<Params>;
  searchParams: Promise<SearchParams>;
}

export interface NavItem {
  label: string;
  href: string;
  external?: boolean;
}

export interface BlogPost {
  slug: string;
  title: string;
  description: string;
  date: string;
  author?: string;
  image?: string;
  tags?: string[];
  content?: string;
}
