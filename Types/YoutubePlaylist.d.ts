export interface YouTubeThumbnail {
  url: string;
  width: number;
  height: number;
}

export interface YouTubeThumbnails {
  default: YouTubeThumbnail;
  medium: YouTubeThumbnail;
  high: YouTubeThumbnail;
  standard?: YouTubeThumbnail;
  maxres?: YouTubeThumbnail;
}

export interface YouTubeResourceId {
  kind: string; // usually "youtube#video"
  videoId: string;
}

export interface YouTubeSnippet {
  publishedAt: string;
  channelId: string;
  title: string;
  description: string;
  thumbnails: YouTubeThumbnails;
  channelTitle: string;
  playlistId: string;
  position: number;
  resourceId: YouTubeResourceId;
  videoOwnerChannelTitle: string;
  videoOwnerChannelId: string;
}

export interface YouTubePlaylistItem {
  kind: string; // "youtube#playlistItem"
  etag: string;
  id: string;
  snippet: YouTubeSnippet;
}

export interface YouTubePageInfo {
  totalResults: number;
  resultsPerPage: number;
}

export interface YouTubePlaylistItemsResponse {
  kind: string; // "youtube#playlistItemListResponse"
  etag: string;
  items: YouTubePlaylistItem[];
  pageInfo: YouTubePageInfo;
  nextPageToken?: string;
  prevPageToken?: string;
}

// Wrapper around Axios-style response
export interface YouTubeApiResponse {
  data: YouTubePlaylistItemsResponse;
  status: number;
  statusText: string;
  headers: Record<string, string | number>;
  config: Record<string, unknown>;
  request: unknown;
}
