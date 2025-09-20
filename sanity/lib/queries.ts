import { defineQuery } from "next-sanity";

export const STARTUPS_QUERIES =
  defineQuery(`*[_type=="startup" && defined(slug.current)] | order(_createdAt desc) {
  _id, 
    title, 
    slug, 
    _createdAt, 
    author -> {
      _id,
      name,
      slug,
      image,
      bio
    }, 
    view, 
    description, 
    category, 
    image
}`);
