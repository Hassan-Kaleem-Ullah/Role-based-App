jest.mock("../src/services/storage.service", () => ({
  uploadFile: jest.fn(),
}));
process.env.JWT_SECRET = "test_secret_123";

jest.mock("../src/models/user.model");

const request = require("supertest");
const app = require("../src/app");
const userModel = require("../src/models/user.model");

describe("POST /api/auth/register", () => {
  beforeEach(() => {
  jest.clearAllMocks();
}); 
  test("should register a new user and return 201", async () => {
    userModel.findOne.mockResolvedValue(null);

    userModel.create.mockResolvedValue({
      username: "hassan",
      email: "hassan@gmail.com",
      role: "user",
    });

    const response = await request(app)
      .post("/api/auth/register")
      .send({
        username: "hassan",
        email: "hassan@gmail.com",
        password: "123456",
        role: "user",
      });

    expect(response.status).toBe(201);
    expect(response.body.msg).toBe("User registered");
    expect(userModel.create).toHaveBeenCalled();
  });
  test("should reject registration with missing fields", async () => {
  const response = await request(app)
    .post("/api/auth/register")
    .send({
      username: "",
      email: "hassan@gmail.com",
      password: "123456",
    });

  expect(response.status).toBe(400);
  expect(response.body.msg).toBe("Please fill the inputs");

  expect(userModel.findOne).not.toHaveBeenCalled();
  expect(userModel.create).not.toHaveBeenCalled();
});
});

describe("POST /api/auth/login", () => {
  test("should login successfully", async () => {
    const mockUser = {
      _id: "123456",
      username: "hassan",
      email: "hassan@gmail.com",
      password: "hashedPassword",
      role: "user",
    };

    userModel.findOne.mockReturnValue({
      select: jest.fn().mockResolvedValue(mockUser),
    });

    jest.spyOn(require("bcryptjs"), "compare")
      .mockResolvedValue(true);

    const response = await request(app)
      .post("/api/auth/login")
      .send({
        identifier: "hassan",
        password: "123456",
      });

    expect(response.status).toBe(200);
    expect(response.body.msg).toBe("Login Successful");
    expect(response.body.role).toBe("user");
    expect(response.headers["set-cookie"]).toBeDefined();
  });

  test("should reject login with incorrect password", async () => {
  const mockUser = {
    _id: "123456",
    username: "hassan",
    email: "hassan@gmail.com",
    password: "hashedPassword",
    role: "user",
  };

  userModel.findOne.mockReturnValue({
    select: jest.fn().mockResolvedValue(mockUser),
  });

  jest.spyOn(require("bcryptjs"), "compare")
    .mockResolvedValue(false);

  const response = await request(app)
    .post("/api/auth/login")
    .send({
      identifier: "hassan",
      password: "wrongPassword",
    });

  expect(response.status).toBe(401);
  expect(response.body.msg).toBe("Invalid Credentials");
});
});

describe("GET /api/auth/me", () => {
  test("should reject unauthenticated users", async () => {
    const response = await request(app)
      .get("/api/auth/me");

    expect(response.status).toBe(401);
    expect(response.body.msg).toBe("Unauthorized");
  });
  test("should return user data for authenticated users", async () => {
  const jwt = require("jsonwebtoken");

  const token = jwt.sign(
    { _id: "123456", role: "user" },
    process.env.JWT_SECRET
  );

  const response = await request(app)
    .get("/api/auth/me")
    .set("Cookie", `token=${token}`);

  expect(response.status).toBe(200);
  expect(response.body.user._id).toBe("123456");
  expect(response.body.user.role).toBe("user");
});
});