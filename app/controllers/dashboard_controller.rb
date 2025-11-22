class DashboardController < ApplicationController
  def index
    @total_patients = Patient.count
    @total_doctors = Doctor.count
    @today_appointments = Appointment.where(appointment_time: Time.zone.now.beginning_of_day..Time.zone.now.end_of_day).count
  end
end
