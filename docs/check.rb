# The one check of this site. Build first, then: ruby docs/check.rb _site
# Looks for dead links and missing pictures, papers the homepage names but does not have, a CV that is not the public one, and Meta AI on the homepage.
require 'cgi'
require 'digest'
require 'json'
require 'yaml'
require 'zlib'

site = ARGV[0] || '_site'
root = File.expand_path('..', __dir__)
wrong = []

Dir.glob("#{site}/**/*.html").sort.each do |file|
  html = File.read(file, encoding: 'UTF-8')
  html.scan(/\s(?:href|src|data-src)="([^"]*)"|content="(https:\/\/xzx34\.github\.io\/[^"]*)"/).flatten.compact.uniq.each do |raw|
    url = CGI.unescapeHTML(raw).sub('https://xzx34.github.io/', '/')
    next if url =~ /\A(?:[a-z]+:|\/\/)/i || url.start_with?('/AlgoWorlds/', '/ProbeAgent/')
    path, anchor = url.split('#', 2)
    path = path.to_s.split('?').first.to_s
    target = path.empty? ? file : File.join(path.start_with?('/') ? site : File.dirname(file), path)
    target = File.join(target, 'index.html') if File.directory?(target)
    if !File.file?(target)
      wrong << "#{file}: #{raw} does not exist"
    elsif anchor.to_s != '' && target.end_with?('.html') && !File.read(target, encoding: 'UTF-8').include?("id=\"#{anchor}\"")
      wrong << "#{file}: #{raw} has no such place"
    end
  end
end

papers = YAML.safe_load(File.read("#{root}/_data/publications.yml"))
home = JSON.parse(File.read("#{root}/_data/home.json"))
(home['latestPreprints'] + home['selectedWorks']).each do |id|
  wrong << "homepage: no paper #{id}" unless papers.any? { |paper| paper['id'] == id }
  wrong << "homepage: no figure for #{id}" unless File.file?("#{root}/images/papers/#{id}.webp")
end

cv = File.binread("#{root}/files/Zixiang_Xu_Full_CV.pdf")
parts = cv.scan(/stream\r?\n(.*?)\r?\nendstream/mn).flatten.map { |part| Zlib::Inflate.inflate(part) rescue '' }
wrong << 'CV: it has a phone link, so it is not the public version' if [cv, *parts].any? { |part| part.b =~ /tel:/in }
wrong << 'CV: the number after ?v= in _config.yml is not its hash' unless File.read("#{root}/_config.yml").include?("?v=#{Digest::SHA256.hexdigest(cv)[0, 12]}")
wrong << 'homepage: Meta AI is mentioned' if File.read("#{site}/index.html", encoding: 'UTF-8').include?('Meta AI')

puts wrong.empty? ? 'All fine.' : wrong
exit wrong.empty?
