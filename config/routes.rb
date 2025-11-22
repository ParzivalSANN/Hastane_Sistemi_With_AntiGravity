Rails.application.routes.draw do
  root 'dashboard#index'

  resources :doctors
  resources :patients do
    resources :medical_records
  end
  resources :appointments
  resources :departments
end
