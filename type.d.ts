type ProjectImage = { id: number; url: string; is_cover: boolean; sort_order: number };

type Project = {
  id: number;
  title: string;
  description: string;
  image: string | null;
  cover_image?: string | null;
  images?: ProjectImage[];
  tags: string[];
  source: string | null;
  visit: string | null;
};
