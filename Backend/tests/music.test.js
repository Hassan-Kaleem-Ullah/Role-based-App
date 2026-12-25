jest.mock("../src/services/storage.service", () => jest.fn());

jest.mock("../src/models/music.model");

jest.mock("../src/models/user.model");

const request = require("supertest");
const app = require("../src/app");
const musicModel = require("../src/models/music.model");
const userModel = require("../src/models/user.model");
const jwt = require("jsonwebtoken");

process.env.JWT_SECRET = "test_secret_123";

describe("POST /api/music/uploadMusic", () => {
  test("should prevent normal users from uploading music", async () => {
    const token = jwt.sign(
      { _id: "123456", role: "user" },
      process.env.JWT_SECRET
    );

    const response = await request(app)
      .post("/api/music/uploadMusic")
      .set("Cookie", `token=${token}`);

    expect(response.status).toBe(403);
    expect(response.body.msg).toBe("Forbidden");
  });
  test("should allow artists to upload music", async () => {
  const token = jwt.sign(
    { _id: "123456", role: "artist" },
    process.env.JWT_SECRET
  );

  const mockFile = Buffer.from("fake music file");
require("../src/services/storage.service").mockResolvedValue({
  url: "https://example.com/music.mp3",
});

  musicModel.create.mockResolvedValue({
    title: "Test Music",
    by: "123456",
    musicUrl: "https://example.com/music.mp3",
  });

  const response = await request(app)
    .post("/api/music/uploadMusic")
    .set("Cookie", `token=${token}`)
    .field("title", "Test Music")
    .attach("music", mockFile, "test.mp3");

  expect(response.status).toBe(201);
  expect(response.body.msg).toBe("Music uploaded successfully");
  expect(musicModel.create).toHaveBeenCalled();
});
});
