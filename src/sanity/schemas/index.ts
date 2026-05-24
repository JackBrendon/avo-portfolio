import type { SchemaTypeDefinition } from "sanity";

import { about } from "./about";
import { experience } from "./experience";
import { galleryItem } from "./galleryItem";
import { project } from "./project";
import { siteSettings } from "./siteSettings";
import { social } from "./social";

export const schemaTypes: SchemaTypeDefinition[] = [
  siteSettings,
  about,
  experience,
  project,
  galleryItem,
  social,
];
