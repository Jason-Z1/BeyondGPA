type IdentityType = "user" | "session" | "ip";

export type RateLimitPolicy = {
   key: string;
   method: "GET" | "POST" | "PUT" | "DELETE" | "PATCH";
   path: RegExp;
   limit: number;
   windowSeconds: number;
   identity: IdentityType;
};

export const RATE_LIMIT_POLICIES: RateLimitPolicy[] = [
   // Pubic reads
   {
      key: "project-search",
      method: "GET",
      path: /^\/api\/v1\/project$/,
      limit: 60,
      windowSeconds: 60,
      identity: "session",
   },
   {
      key: "project-read",
      method: "GET",
      path: /^\/api\/v1\/project\/[^/]+$/,
      limit: 60,
      windowSeconds: 60,
      identity: "session",
   },
   {
      key: "project-image-serve",
      method: "GET",
      path: /^\/api\/v1\/project\/[^/]+\/image\/[^/]+$/,
      limit: 60,
      windowSeconds: 60,
      identity: "session",
   },
  {
    key: "project-skill-tags-list",
    method: "GET",
    path: /^\/api\/v1\/project\/skill-tags\/?$/,
    limit: 30,
    windowSeconds: 60,
    identity: "session",
  },

   // Creation

   {
      key: "project-create",
      method: "POST",
      path: /^\/api\/v1\/project$/,
      limit: 10,
      windowSeconds: 60,
      identity: "user",
   },
   {
      key: "project-skill-tag-create",
      method: "POST",
      path: /^\/api\/v1\/project\/skill-tags\/?$/,
      limit: 20,
      windowSeconds: 60,
      identity: "user",
   },
   {
      key: "project-skill-tag-add",
      method: "POST",
      path: /^\/api\/v1\/project\/[^/]+\/skill-tag\/[^/]+$/,
      limit: 30,
      windowSeconds: 60,
      identity: "user",
   },
   {
      key: "link-add",
      method: "POST",
      path: /^\/api\/v1\/project\/[^/]+\/link$/,
      limit: 30,
      windowSeconds: 60,
      identity: "user",
   },
   {
      key: "contributor-add",
      method: "POST",
      path: /^\/api\/v1\/project\/[^/]+\/contributor$/,
      limit: 20,
      windowSeconds: 60,
      identity: "user",
   },
   {
      key: "question-add",
      method: "POST",
      path: /^\/api\/v1\/project\/[^/]+\/question$/,
      limit: 30,
      windowSeconds: 60,
      identity: "user",
   },

   // Transfer

   {
      key: "project-owner-transfer",
      method: "POST",
      path: /^\/api\/v1\/project\/[^/]+\/owner$/,
      limit: 10,
      windowSeconds: 60,
      identity: "user",
   },

   // Heavy uploads (images, thumbnails)

   {
      key: "thumbnail-upload",
      method: "POST",
      path: /^\/api\/v1\/project\/[^/]+\/thumbnail$/,
      limit: 10, 
      windowSeconds: 60,
      identity: "user",
   },
   {
      key: "image-upload",
      method: "POST",
      path: /^\/api\/v1\/project\/[^/]+\/image$/,
      limit: 10,
      windowSeconds: 60,
      identity: "user",
   },

   // Modify

   {
      key: "project-visibility-update",
      method: "PUT",
      path: /^\/api\/v1\/project\/[^/]+\/visibility$/,
      limit: 20,
      windowSeconds: 60,
      identity: "user",
   },
   {
      key: "project-title-update",
      method: "PUT",
      path: /^\/api\/v1\/project\/[^/]+\/title$/,
      limit: 30,
      windowSeconds: 60,
      identity: "user",
   },
   {
      key: "project-course-update",
      method: "PUT",
      path: /^\/api\/v1\/project\/[^/]+\/course$/,
      limit: 20,
      windowSeconds: 60,
      identity: "user",
   },
   {
      key: "project-description-update",
      method: "PUT",
      path: /^\/api\/v1\/project\/[^/]+\/description$/,
      limit: 30,
      windowSeconds: 60,
      identity: "user",
   },
   {
      key: "thumbnail-alt-update",
      method: "PUT",
      path: /^\/api\/v1\/project\/[^/]+\/thumbnail$/,
      limit: 30,
      windowSeconds: 60,
      identity: "user",
   },
   {
      key: "image-alt-update",
      method: "PUT",
      path: /^\/api\/v1\/project\/[^/]+\/image\/[^/]+$/,
      limit: 30,
      windowSeconds: 60,
      identity: "user",
   },
   {
      key: "contributor-update",
      method: "PUT",
      path: /^\/api\/v1\/project\/[^/]+\/contributor\/[^/]+$/,
      limit: 30,
      windowSeconds: 60,
      identity: "user",
   },
   {
      key: "link-update",
      method: "PUT",
      path: /^\/api\/v1\/project\/[^/]+\/link\/[^/]+$/,
      limit: 30,
      windowSeconds: 60,
      identity: "user",
   },
   {
      key: "question-update",
      method: "PUT",
      path: /^\/api\/v1\/project\/[^/]+\/question\/[^/]+$/,
      limit: 30,
      windowSeconds: 60,
      identity: "user",
   },

   // Delete

   {
      key: "project-delete",
      method: "DELETE",
      path: /^\/api\/v1\/project\/[^/]+$/,
      limit: 10,
      windowSeconds: 60,
      identity: "user",
   },

   {
      key: "contributor-delete",
      method: "DELETE",
      path: /^\/api\/v1\/project\/[^/]+\/contributor\/[^/]+$/,
      limit: 20,
      windowSeconds: 60,
      identity: "user",
   },

   {
      key: "project-skill-tag-delete",
      method: "DELETE",
      path: /^\/api\/v1\/project\/[^/]+\/skill-tag\/[^/]+$/,
      limit: 30,
      windowSeconds: 60,
      identity: "user",
   },
   {
      key: "thumbnail-delete",
      method: "DELETE",
      path: /^\/api\/v1\/project\/[^/]+\/thumbnail$/,
      limit: 10,
      windowSeconds: 60,
      identity: "user",
   },
   {
      key: "image-delete",
      method: "DELETE",
      path: /^\/api\/v1\/project\/[^/]+\/image\/[^/]+$/,
      limit: 30,
      windowSeconds: 60,
      identity: "user",
   },
   {
      key: "link-delete",
      method: "DELETE",
      path: /^\/api\/v1\/project\/[^/]+\/link\/[^/]+$/,
      limit: 20,
      windowSeconds: 60,
      identity: "user",
   },
   {
      key: "question-delete",
      method: "DELETE",
      path: /^\/api\/v1\/project\/[^/]+\/question\/[^/]+$/,
      limit: 20,
      windowSeconds: 60,
      identity: "user",
   },
]

export function resolvePolicy(method: string, pathname: string): RateLimitPolicy | null {
   const upper = method.toUpperCase();
   const match = RATE_LIMIT_POLICIES.find(
      (p) => p.method === upper && p.path.test(pathname)
   );
   return match ?? null;
}
