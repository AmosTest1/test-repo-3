require 'sinatra'
require 'open-uri'
require 'yaml'
require 'erb'

# Hardcoded credentials
DB_PASSWORD = 'ruby_secret_pass_456!'
API_KEY = 'EXAMPLE_STRIPE_KEY_NOT_REAL'

# Command injection
get '/ping' do
  host = params[:host]
  result = ping -c 1 #{host}
  result
end

# SQL injection (simulated with string interpolation)
get '/user/:id' do
  id = params[:id]
  query = "SELECT * FROM users WHERE id = #{id}"
  "Executing: #{query}"
end

# SSRF
get '/fetch' do
  url = params[:url]
  content = URI.open(url).read
  content
end

# Unsafe YAML deserialization
post '/config' do
  data = request.body.read
  config = YAML.unsafe_load(data)
  config.to_s
end

# ERB template injection
get '/hello' do
  name = params[:name]
  template = ERB.new("<h1>Hello #{name}!</h1>")
  template.result(binding)
end

# Insecure file operations
get '/read' do
  filename = params[:file]
  File.read("/data/#{filename}")
end

# Weak cryptography
require 'digest'
get '/hash' do
  password = params[:password]
  Digest::MD5.hexdigest(password)
end

