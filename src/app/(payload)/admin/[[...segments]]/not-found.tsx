import { NotFoundPage } from "@payloadcms/next/views";

import config from "@payload-config";

import { importMap } from "../importMap";

type NotFoundProps = {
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

export default async function NotFound({ params, searchParams }: NotFoundProps) {
  return NotFoundPage({
    config,
    importMap,
    params: params.then((resolved) => ({
      segments: resolved.segments ?? [],
    })),
    searchParams: normalizeSearchParams(searchParams),
  });
}
