import { describe, it, beforeEach } from "mocha";
import { expect } from "chai";
import sinon from "sinon";
import request from "supertest";
import express from "express";

import { LoginUseCase } from "../../../src/modules/auth/application/use-cases/login.use-case";
import { LoginController } from "../../../src/modules/auth/presentation/http/controllers/login.controller";
import { loginSchema } from "../../../src/modules/auth/presentation/http/validators/login.schema";
import { validateRequest } from "../../../src/app/middlewares/validate-request.middleware";
import { errorHandler } from "../../../src/app/middlewares/error-handler.middleware";

import type { IUserRepository } from "../../../src/modules/auth/domain/repositories/user.repository";
import type { IPasswordService } from "../../../src/shared/interfaces/IPasswordService";
import type { IJwtTokenService } from "../../../src/shared/interfaces/IJwtTokenService";
import type { IRefreshTokenService } from "../../../src/shared/interfaces/IRefreshTokenService";
import type { IStorageService } from "../../../src/shared/interfaces/IStorageService";

describe("Login API Integration", () => {

    const user = {
        id: "user-101",
        name: "John",
        email: "john@example.com",
        password_hash: "hashed-password",
        role: "CUSTOMER",
        status: "ACTIVE",
        phone: null,
        phone_verified: false,
        profile_picture_key: null
    };

    const userRepository = {
        findByEmail: sinon.stub()
    };

    const passwordService = {
        verify: sinon.stub()
    };

    const jwtTokenService = {
        generateAccessToken: sinon.stub(),
        generateRefreshToken: sinon.stub()
    };

    const refreshTokenService = {
        store: sinon.stub()
    };

    const storageService = {
        getFileUrl: sinon.stub()
    };

    const useCase = new LoginUseCase(
        userRepository as unknown as IUserRepository,
        passwordService as unknown as IPasswordService,
        jwtTokenService as unknown as IJwtTokenService,
        refreshTokenService as unknown as IRefreshTokenService,
        storageService as unknown as IStorageService
    );

    const controller = new LoginController(
        useCase,
        refreshTokenService as unknown as IRefreshTokenService
    );

    const app = express();

    app.use(express.json());

    app.post(
        "/api/auth/login",
        validateRequest(loginSchema),
        controller.login
    );

    app.use(errorHandler);

    beforeEach(() => {

        sinon.reset();

        userRepository.findByEmail.resolves(user);

        passwordService.verify.resolves(true);

        jwtTokenService.generateAccessToken.returns("access-token");

        jwtTokenService.generateRefreshToken.returns("refresh-token");

        refreshTokenService.store.resolves();

    });

    it("should login successfully and set authentication cookies", async () => {

        const response = await request(app)
            .post("/api/auth/login")
            .send({
                email: "john@example.com",
                password: "Password123"
            });

        expect(response.status).to.equal(200);

        expect(response.body.success).to.equal(true);

        expect(response.body.data.user.email).to.equal("john@example.com");

        const cookies = String(response.headers["set-cookie"]);

        expect(cookies).to.include("accessToken=access-token");

        expect(cookies).to.include("refreshToken=refresh-token");

    });

    it("should reject invalid email format", async () => {

        const response = await request(app)
            .post("/api/auth/login")
            .send({
                email: "invalid-email",
                password: "Password123"
            });

        expect(response.status).to.equal(400);

        expect(response.body.errorCode).to.equal("VALIDATION_ERROR");

        expect(userRepository.findByEmail.called).to.equal(false);

    });

    it("should reject incorrect credentials", async () => {

        passwordService.verify.resolves(false);

        const response = await request(app)
            .post("/api/auth/login")
            .send({
                email: "john@example.com",
                password: "WrongPassword"
            });

        expect(response.status).to.equal(401);

        expect(response.body.errorCode).to.equal("INVALID_CREDENTIALS");

    });

});