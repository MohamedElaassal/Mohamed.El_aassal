export interface CvDownload {
  id: string
  fileName: string
  labelKey: string
}

/** CV files live in public/cv (synced to docs/cv on build). */
export const cvDownloads: CvDownload[] = [
  {
    id: 'en',
    fileName: 'MOHAMED-EL AASSAL.pdf',
    labelKey: 'hero.cvEnglish',
  },
  {
    id: 'fr',
    fileName: 'MOHAMED_EL AASSAL.pdf',
    labelKey: 'hero.cvFrench',
  },
]

export const getCvUrl = (fileName: string): string => {
  const baseUrl = import.meta.env.BASE_URL
  return `${baseUrl}cv/${encodeURIComponent(fileName)}`
}
