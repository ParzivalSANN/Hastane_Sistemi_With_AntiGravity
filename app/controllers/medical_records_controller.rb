class MedicalRecordsController < ApplicationController
  before_action :set_patient
  before_action :set_medical_record, only: %i[show edit update destroy]

  def index
    @medical_records = @patient.medical_records
  end

  def show; end

  def new
    @medical_record = @patient.medical_records.build
  end

  def edit; end

  def create
    @medical_record = @patient.medical_records.build(medical_record_params)
    @medical_record.doctor_id = Doctor.first&.id # Placeholder: In real app, current_user.doctor_id

    if @medical_record.save
      redirect_to patient_path(@patient), notice: 'Medical record was successfully created.'
    else
      render :new, status: :unprocessable_entity
    end
  end

  def update
    if @medical_record.update(medical_record_params)
      redirect_to patient_path(@patient), notice: 'Medical record was successfully updated.'
    else
      render :edit, status: :unprocessable_entity
    end
  end

  def destroy
    @medical_record.destroy
    redirect_to patient_medical_records_url(@patient), notice: 'Medical record was successfully destroyed.'
  end

  private

  def set_patient
    @patient = Patient.find(params[:patient_id])
  end

  def set_medical_record
    @medical_record = @patient.medical_records.find(params[:id])
  end

  def medical_record_params
    params.require(:medical_record).permit(:diagnosis, :prescription, :visit_date)
  end
end
