import "server-only";
import { gql, GraphQLClient } from "graphql-request";
import { sampleAccount, sampleVideos } from "./sample-data";

// Data comes from Hygraph when HYGRAPH_ENDPOINT and HYGRAPH_TOKEN are set (put them
// in .env.local, which git ignores). Without them the app uses the local sample data,
// so it runs with no account or keys.

const endpoint = process.env.HYGRAPH_ENDPOINT;
const token = process.env.HYGRAPH_TOKEN;

export const usingHygraph = Boolean(endpoint && token);

function client() {
  return new GraphQLClient(endpoint, { headers: { Authorization: `Bearer ${token}` } });
}

const VIDEO_FIELDS = `
  id
  slug
  title
  description
  tags
  seen
  thumbnail { url }
  mp4 { url }
`;

export async function getVideos() {
  if (!usingHygraph) return sampleVideos;
  const data = await client().request(gql`
    query Videos {
      videos(first: 100) { ${VIDEO_FIELDS} }
    }
  `);
  return data.videos;
}

export async function getVideo(slug) {
  if (!usingHygraph) return sampleVideos.find((v) => v.slug === slug) ?? null;
  const data = await client().request(
    gql`
      query Video($slug: String!) {
        video(where: { slug: $slug }) { ${VIDEO_FIELDS} }
      }
    `,
    { slug }
  );
  return data.video;
}

export async function getAccount() {
  const username = process.env.HYGRAPH_ACCOUNT_USERNAME;
  if (!usingHygraph || !username) return sampleAccount;
  const data = await client().request(
    gql`
      query Account($username: String!) {
        account(where: { username: $username }) { username avatar { url } }
      }
    `,
    { username }
  );
  return data.account
    ? { username: data.account.username, avatar: data.account.avatar?.url ?? null }
    : sampleAccount;
}

export async function markSeen(slug) {
  if (!usingHygraph) return { ok: true, stored: false };
  await client().request(
    gql`
      mutation MarkSeen($slug: String!) {
        updateVideo(where: { slug: $slug }, data: { seen: true }) { id }
        publishVideo(where: { slug: $slug }, to: PUBLISHED) { id }
      }
    `,
    { slug }
  );
  return { ok: true, stored: true };
}

export function filterByTag(videos, tag) {
  return videos.filter((v) => v.tags?.includes(tag));
}
