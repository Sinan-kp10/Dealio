import { describe, it, beforeEach } from "mocha";
import { expect } from "chai";
import { rejects } from "node:assert/strict";
import sinon from "sinon";
import { LoginUseCase } from "../../../src/modules/auth/application/use-cases/login.use-case";
import type { User } from "../../../src/modules/auth/domain/entities/user.entity";
import type { IUserRepository } from "../../../src/modules/auth/domain/repositories/user.repository";
import type { IPasswordService } from "../../../src/shared/interfaces/IPasswordService";
import type { IJwtTokenService } from "../../../src/shared/interfaces/IJwtTokenService";
import type { IRefreshTokenService } from "../../../src/shared/interfaces/IRefreshTokenService";
import type { IStorageService } from "../../../src/shared/interfaces/IStorageService";

describe("LoginUseCase", () => {

    const user: User = {
        id: "user-101",
        name: "John",
        email: "john@example.com",
        password_hash: "hashed-password",
        role: "CUSTOMER",
        status: "ACTIVE",
        suspension_reason: null,
        suspended_at: null,
        enterprise_id: null,
        phone: null,
        phone_verified: false,
        email_verified: true,
        profile_picture_key: null,
        created_at: new Date(),
        updated_at: new Date()
    };

    const input = {
        email: "john@example.com",
        password: "Password123"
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

    beforeEach(() => {

        sinon.reset();

        userRepository.findByEmail.resolves(user);

        passwordService.verify.resolves(true);

        jwtTokenService.generateAccessToken.returns("access-token");

        jwtTokenService.generateRefreshToken.returns("refresh-token");

        refreshTokenService.store.resolves();

    });

    it("should login successfully", async () => {

        const result = await useCase.execute(input);

        expect(result.user.email).to.equal("john@example.com");

        expect(result.accessToken).to.equal("access-token");

        expect(result.refreshToken).to.equal("refresh-token");

    });

    it("should reject login when user does not exist", async () => {

        userRepository.findByEmail.resolves(null);

        await rejects(
            useCase.execute(input),
            {
                errorCode: "INVALID_CREDENTIALS"
            }
        );

    });

    it("should reject login with incorrect password", async () => {

        passwordService.verify.resolves(false);

        await rejects(
            useCase.execute(input),
            {
                errorCode: "INVALID_CREDENTIALS"
            }
        );

    });

    it("should reject suspended accounts", async () => {

        userRepository.findByEmail.resolves({
            ...user,
            status: "SUSPENDED"
        });

        await rejects(
            useCase.execute(input),
            {
                errorCode: "ACCOUNT_SUSPENDED"
            }
        );

        expect(jwtTokenService.generateAccessToken.called).to.equal(false);

    });

});