import React from "react";
import { VERIFIED_BLOG_POSTS } from "@/lib/data/verified-catalog";

export function BlogSection() {
  return (
    <section className="wrap mt-[104px]" id="blog" aria-labelledby="blogTitle">
      <div>
        <p className="text-[16px] font-normal text-[#6b6b6b]">From the blog</p>
        <h2
          id="blogTitle"
          className="display-heading mt-2.5 text-[40px] text-[#111111] md:text-[46px] lg:text-[54px]"
        >
          Read before you jump
        </h2>
      </div>

      <ul className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {VERIFIED_BLOG_POSTS.map((post) => (
          <li key={post.slug}>
            <a
              href={post.href}
              target="_blank"
              rel="noreferrer"
              className="group block"
            >
              <div className="aspect-[16/9] overflow-hidden rounded-[16px] bg-[#f3f4f6]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={post.imageUrl}
                  alt={post.imageAlt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <p className="mt-3 text-[12.5px] font-medium text-[#6b6b6b]">
                {post.category} · {post.readTime}
              </p>
              <h3 className="mt-1 text-[17px] font-semibold leading-[1.35] tracking-[-0.01em] text-[#111111] group-hover:underline group-hover:underline-offset-4">
                {post.title}
              </h3>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
