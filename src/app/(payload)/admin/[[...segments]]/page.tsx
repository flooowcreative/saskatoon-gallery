import { RootPage, generatePageMetadata } from "@payloadcms/next/views";

import config from "@payload-config";

import { importMap } from "../importMap";

type PageProps = {
  params: Promise<{
    segments?: string[];
  }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

const normalizeSearchParams = (
  params: Promise<Record<string, string | string[] | undefined>>,
) =>
  params.then((resolved) =>
    Object.fromEntries(
      Object.entries(resolved).filter((entry) => entry[1] !== undefined),
    ) as Record<string, string | string[]>,
  );

export const generateMetadata = async ({
  params,
  searchParams,
}: PageProps) =>
  generatePageMetadata({
    config,
    params: params.then((resolved) => ({
      segments: resolved.segments ?? [],
    })),
    searchParams: normalizeSearchParams(searchParams),
  });

export default async function Page({ params, searchParams }: PageProps) {
  return RootPage({
    config,
    importMap,
    params: params.then((resolved) => ({
      segments: resolved.segments ?? [],
    })),
    searchParams: normalizeSearchParams(searchParams),
  });
}
