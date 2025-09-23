import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddValidationsToAdminSupportEneties1758628725891
  implements MigrationInterface
{
  name = 'AddValidationsToAdminSupportEneties1758628725891';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "support_tickets" DROP COLUMN "email"`,
    );
    await queryRunner.query(
      `ALTER TABLE "support_tickets" ADD "email" character varying(255) NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "support_tickets" DROP COLUMN "subject"`,
    );
    await queryRunner.query(
      `ALTER TABLE "support_tickets" ADD "subject" character varying(200) NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "support_tickets" DROP COLUMN "status"`,
    );
    await queryRunner.query(
      `ALTER TABLE "support_tickets" ADD "status" character varying(20) NOT NULL DEFAULT 'open'`,
    );
    await queryRunner.query(
      `ALTER TABLE "support_tickets" DROP COLUMN "priority"`,
    );
    await queryRunner.query(
      `ALTER TABLE "support_tickets" ADD "priority" character varying(10) NOT NULL DEFAULT 'low'`,
    );
    await queryRunner.query(
      `ALTER TABLE "support_tickets" DROP COLUMN "adminResponse"`,
    );
    await queryRunner.query(
      `ALTER TABLE "support_tickets" ADD "adminResponse" text`,
    );
    await queryRunner.query(
      `ALTER TABLE "support_tickets" DROP COLUMN "assignedTo"`,
    );
    await queryRunner.query(
      `ALTER TABLE "support_tickets" ADD "assignedTo" character varying(255)`,
    );
    await queryRunner.query(
      `ALTER TABLE "admins" DROP CONSTRAINT "UQ_051db7d37d478a69a7432df1479"`,
    );
    await queryRunner.query(`ALTER TABLE "admins" DROP COLUMN "email"`);
    await queryRunner.query(
      `ALTER TABLE "admins" ADD "email" character varying(255) NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "admins" ADD CONSTRAINT "UQ_051db7d37d478a69a7432df1479" UNIQUE ("email")`,
    );
    await queryRunner.query(`ALTER TABLE "admins" DROP COLUMN "password"`);
    await queryRunner.query(
      `ALTER TABLE "admins" ADD "password" character varying(255) NOT NULL`,
    );
    await queryRunner.query(`ALTER TABLE "admins" DROP COLUMN "firstName"`);
    await queryRunner.query(
      `ALTER TABLE "admins" ADD "firstName" character varying(100) NOT NULL`,
    );
    await queryRunner.query(`ALTER TABLE "admins" DROP COLUMN "lastName"`);
    await queryRunner.query(
      `ALTER TABLE "admins" ADD "lastName" character varying(100) NOT NULL`,
    );
    await queryRunner.query(`ALTER TABLE "admins" DROP COLUMN "rememberToken"`);
    await queryRunner.query(
      `ALTER TABLE "admins" ADD "rememberToken" character varying(255)`,
    );
    await queryRunner.query(
      `ALTER TABLE "admins" DROP COLUMN "passwordResetToken"`,
    );
    await queryRunner.query(
      `ALTER TABLE "admins" ADD "passwordResetToken" character varying(255)`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "admins" DROP COLUMN "passwordResetToken"`,
    );
    await queryRunner.query(
      `ALTER TABLE "admins" ADD "passwordResetToken" character varying`,
    );
    await queryRunner.query(`ALTER TABLE "admins" DROP COLUMN "rememberToken"`);
    await queryRunner.query(
      `ALTER TABLE "admins" ADD "rememberToken" character varying`,
    );
    await queryRunner.query(`ALTER TABLE "admins" DROP COLUMN "lastName"`);
    await queryRunner.query(
      `ALTER TABLE "admins" ADD "lastName" character varying NOT NULL`,
    );
    await queryRunner.query(`ALTER TABLE "admins" DROP COLUMN "firstName"`);
    await queryRunner.query(
      `ALTER TABLE "admins" ADD "firstName" character varying NOT NULL`,
    );
    await queryRunner.query(`ALTER TABLE "admins" DROP COLUMN "password"`);
    await queryRunner.query(
      `ALTER TABLE "admins" ADD "password" character varying NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "admins" DROP CONSTRAINT "UQ_051db7d37d478a69a7432df1479"`,
    );
    await queryRunner.query(`ALTER TABLE "admins" DROP COLUMN "email"`);
    await queryRunner.query(
      `ALTER TABLE "admins" ADD "email" character varying NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "admins" ADD CONSTRAINT "UQ_051db7d37d478a69a7432df1479" UNIQUE ("email")`,
    );
    await queryRunner.query(
      `ALTER TABLE "support_tickets" DROP COLUMN "assignedTo"`,
    );
    await queryRunner.query(
      `ALTER TABLE "support_tickets" ADD "assignedTo" character varying`,
    );
    await queryRunner.query(
      `ALTER TABLE "support_tickets" DROP COLUMN "adminResponse"`,
    );
    await queryRunner.query(
      `ALTER TABLE "support_tickets" ADD "adminResponse" character varying`,
    );
    await queryRunner.query(
      `ALTER TABLE "support_tickets" DROP COLUMN "priority"`,
    );
    await queryRunner.query(
      `ALTER TABLE "support_tickets" ADD "priority" character varying NOT NULL DEFAULT 'low'`,
    );
    await queryRunner.query(
      `ALTER TABLE "support_tickets" DROP COLUMN "status"`,
    );
    await queryRunner.query(
      `ALTER TABLE "support_tickets" ADD "status" character varying NOT NULL DEFAULT 'open'`,
    );
    await queryRunner.query(
      `ALTER TABLE "support_tickets" DROP COLUMN "subject"`,
    );
    await queryRunner.query(
      `ALTER TABLE "support_tickets" ADD "subject" character varying NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "support_tickets" DROP COLUMN "email"`,
    );
    await queryRunner.query(
      `ALTER TABLE "support_tickets" ADD "email" character varying NOT NULL`,
    );
  }
}
