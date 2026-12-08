import assert from "node:assert/strict";
import { test } from "node:test";
import {
  getYouTubeId,
  getYouTubeThumbnail,
  getYouTubeWatchUrl,
} from "@/lib/media/youtube";

const ID = "dQw4w9WgXcQ";

test("nhận watch URL, youtu.be, shorts, embed, live", () => {
  assert.equal(getYouTubeId(`https://www.youtube.com/watch?v=${ID}&t=42`), ID);
  assert.equal(getYouTubeId(`https://youtu.be/${ID}?si=abc`), ID);
  assert.equal(getYouTubeId(`https://www.youtube.com/shorts/${ID}`), ID);
  assert.equal(getYouTubeId(`https://www.youtube.com/embed/${ID}`), ID);
  assert.equal(getYouTubeId(`https://www.youtube.com/live/${ID}`), ID);
  assert.equal(getYouTubeId(`https://www.youtube-nocookie.com/embed/${ID}`), ID);
  assert.equal(getYouTubeId(`https://m.youtube.com/watch?v=${ID}`), ID);
});

test("từ chối host lạ, URL sai và ID không đúng 11 ký tự", () => {
  assert.equal(getYouTubeId("https://example.com/watch?v=dQw4w9WgXcQ"), null);
  assert.equal(getYouTubeId("not-a-url"), null);
  assert.equal(getYouTubeId("ftp://youtube.com/watch?v=dQw4w9WgXcQ"), null);
  assert.equal(getYouTubeId("https://youtube.com/watch?v=too-short"), null);
  assert.equal(getYouTubeId("https://youtube.com/watch"), null);
  assert.equal(getYouTubeId("https://youtube.com/playlist?list=abc"), null);
});

test("tạo thumbnail và watch URL chuẩn", () => {
  assert.equal(
    getYouTubeThumbnail(`https://youtu.be/${ID}`),
    `https://img.youtube.com/vi/${ID}/hqdefault.jpg`,
  );
  assert.equal(
    getYouTubeWatchUrl(`https://www.youtube.com/embed/${ID}`),
    `https://www.youtube.com/watch?v=${ID}`,
  );
  assert.equal(getYouTubeThumbnail("https://example.com"), null);
  assert.equal(getYouTubeWatchUrl(null), null);
});
