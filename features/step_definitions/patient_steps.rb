Given('I am on the new patient page') do
  visit new_patient_path
end

When('I fill in {string} with {string}') do |field, value|
  fill_in field, with: value
end

When('I click the {string} button') do |button_text|
  click_button button_text
end

Then('I should see {string}') do |content|
  expect(page).to have_content(content)
end

Given('a patient exists with name {string} and identity {string}') do |name, identity|
  first, last = name.split(' ')
  Patient.create!(
    first_name: first,
    last_name: last,
    identity_number: identity,
    date_of_birth: '1990-01-01',
    phone: '5555555555'
  )
end

When('I visit the patient\'s page') do
  patient = Patient.last
  visit patient_path(patient)
end
