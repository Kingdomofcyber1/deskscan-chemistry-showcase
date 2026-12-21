// CHM3101 bank validator + seeded-shuffle utility (compiled & tested in repo).
// Usage: validator questions.json            -> validate bank, exit 1 on error
//        validator --shuffle SEED N [TAKE]   -> print first TAKE shuffled indices (Mulberry32+Fisher-Yates, same as app.js)
#include <cstdint>
#include <fstream>
#include <iostream>
#include <regex>
#include <set>
#include <sstream>
#include <string>
#include <vector>
static uint32_t state_;
static double rnd() { // Mulberry32, mirrors app.js
  state_ += 0x6D2B79F5u;
  uint32_t t = state_;
  t = (t ^ (t >> 15)) * (t | 1u);
  t ^= t + ((t ^ (t >> 7)) * (t | 61u));
  return double(t ^ (t >> 14)) / 4294967296.0;
}
int main(int argc, char** argv) {
  if (argc >= 4 && std::string(argv[1]) == "--shuffle") {
    state_ = uint32_t(std::stoul(argv[2]));
    int n = std::stoi(argv[3]); int take = argc >= 5 ? std::stoi(argv[4]) : n;
    std::vector<int> a(n); for (int i = 0; i < n; i++) a[i] = i;
    for (int i = n - 1; i > 0; i--) { int j = int(rnd() * (i + 1)); std::swap(a[i], a[j]); }
    for (int i = 0; i < take && i < n; i++) std::cout << a[i] << (i + 1 < take ? " " : "\n");
    return 0;
  }
  if (argc < 2) { std::cerr << "usage: validator questions.json | --shuffle SEED N [TAKE]\n"; return 2; }
  std::ifstream in(argv[1]); if (!in) { std::cerr << "cannot open " << argv[1] << "\n"; return 2; }
  std::stringstream ss; ss << in.rdbuf(); std::string s = ss.str();
  std::regex idRe(R"re("id": "(q[0-9]+)")re"), corrRe(R"re("correctId": "(o[0-9]+)")re"), optRe(R"re("id": "(o[0-9]+)")re");
  std::set<std::string> ids; int errors = 0, questions = 0;
  // Split per question block on "id": "q
  size_t pos = 0;
  while (true) {
    size_t start = s.find("\"id\": \"q", pos); if (start == std::string::npos) break;
    size_t next = s.find("\"id\": \"q", start + 8);
    std::string block = s.substr(start, (next == std::string::npos ? s.size() : next) - start);
    pos = start + 8; questions++;
    std::smatch m;
    if (std::regex_search(block, m, idRe)) {
      if (!ids.insert(m[1].str()).second) { std::cerr << "duplicate id " << m[1] << "\n"; errors++; }
    }
    std::set<std::string> opts;
    for (auto it = std::sregex_iterator(block.begin(), block.end(), optRe); it != std::sregex_iterator(); ++it)
      opts.insert((*it)[1].str());
    if (opts.size() < 2 || opts.size() > 5) { std::cerr << "bad option count " << opts.size() << " in block " << questions << "\n"; errors++; }
    if (!std::regex_search(block, m, corrRe)) { std::cerr << "missing correctId block " << questions << "\n"; errors++; }
    else if (!opts.count(m[1].str())) { std::cerr << "correctId " << m[1] << " not in options block " << questions << "\n"; errors++; }
    if (block.find("\"explanationAr\"") == std::string::npos) { std::cerr << "missing Arabic explanation block " << questions << "\n"; errors++; }
  }
  std::cout << "questions=" << questions << " unique_ids=" << ids.size() << " errors=" << errors << "\n";
  return errors ? 1 : 0;
}
