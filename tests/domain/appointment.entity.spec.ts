import { expect } from "chai";
import { Appointment } from "../../src/domain/entities/appointment.entity";

describe("Appointment Entity", () => {
  it("should create an appointment with PENDING status", () => {
    const appt = new Appointment({
      insuredId: "123",
      scheduleId: 1,
      countryISO: "PE",
    });

    expect(appt.status).to.equal("PENDING");
    expect(appt.createdAt).to.be.instanceOf(Date);
  });

  it("should mark appointment as COMPLETED", () => {
    const appt = new Appointment({
      insuredId: "123",
      scheduleId: 1,
      countryISO: "PE",
    });

    appt.completed();
    expect(appt.status).to.equal("COMPLETED");
    expect(appt.updatedAt).to.be.instanceOf(Date);
  });

  it("should throw error if countryISO is invalid", () => {
    expect(() => new Appointment({
      insuredId: "123",
      scheduleId: 1,
      countryISO: "US" as any
    })).to.throw("countryISO must be PE or CL");
  });
});
