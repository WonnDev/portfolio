# 🚀 Universal CV Portfolio System

**Hệ thống cập nhật portfolio thông minh từ mọi loại CV**

## ✨ Tính năng chính

### 🔍 **Universal CV Parser**
- **Nhận diện đa ngôn ngữ**: Tiếng Việt, Tiếng Anh, Mixed
- **Phân loại role tự động**: Mobile, Frontend, Backend, Fullstack
- **Trích xuất thông minh**: Personal info, Skills, Experience, Projects
- **Format linh hoạt**: Hỗ trợ mọi layout CV

### 🎯 **Intelligent Source Updater**
- **3 chiến lược cập nhật**:
  - `complete_rebuild`: Xây dựng lại hoàn toàn khi có thay đổi lớn
  - `comprehensive_update`: Cập nhật toàn diện với dữ liệu đầy đủ
  - `selective_update`: Cập nhật từng phần với dữ liệu giới hạn
- **Template động**: Tự động chọn template phù hợp với role
- **Skill categorization**: Phân loại skills theo role chuyên môn
- **Backup tự động**: An toàn với hệ thống backup

### 🛠️ **CLI Tools mạnh mẽ**
```bash
npm run cv                    # Hiển thị help
npm run cv:analyze           # Phân tích CV
npm run cv:update            # Cập nhật portfolio  
npm run cv:compare           # So sánh 2 CV
npm run cv:template          # Tạo template theo role
npm run cv:status            # Kiểm tra trạng thái
npm run cv:backup            # Quản lý backup
```

## 🚀 Cách sử dụng

### 1. **Phân tích CV**
```bash
# Tự động detect CV trong thư mục
npm run cv:analyze

# Chỉ định file cụ thể
npm run cv:analyze -- -f "path/to/cv.pdf"

# Lưu kết quả ra file
npm run cv:analyze -- -f "cv.pdf" -o "analysis.json"
```

### 2. **Cập nhật Portfolio**
```bash
# Cập nhật thông minh (auto-detect strategy)
npm run cv:update

# Xem trước thay đổi trước khi cập nhật
npm run cv:update -- -p

# Chỉ hiển thị thay đổi (không thực sự cập nhật)
npm run cv:update -- --dry-run

# Chỉ định file CV cụ thể
npm run cv:update -- -f "new-cv.pdf" -p
```

### 3. **So sánh CV**
```bash
npm run cv:compare -- --file1 "cv-old.pdf" --file2 "cv-new.pdf"
```

### 4. **Tạo Template**
```bash
# Template Mobile Developer
npm run cv:template -- -r mobile -n "Your Name"

# Template Frontend Developer  
npm run cv:template -- -r frontend -n "Your Name"

# Template Backend Developer
npm run cv:template -- -r backend -n "Your Name"

# Template Fullstack Developer
npm run cv:template -- -r fullstack -n "Your Name"
```

### 5. **Quản lý Backup**
```bash
# Liệt kê backups
npm run cv:backup -- --list

# Tạo backup mới
npm run cv:backup -- --create

# Khôi phục từ backup
npm run cv:backup -- --restore "App-2025-01-01T12-00-00-000Z.jsx"
```

## 🎨 Hỗ trợ các Role

### 📱 **Mobile Developer**
- **Skills**: Swift, Kotlin, Dart, Flutter, React Native, UIKit, SwiftUI
- **Tools**: Xcode, Android Studio, Firebase, TestFlight
- **Categories**: Mobile Development, Programming Languages, Frameworks & Libraries, Tools & Platforms

### 🌐 **Frontend Developer** 
- **Skills**: React, Vue, Angular, TypeScript, Tailwind CSS, Next.js
- **Tools**: Webpack, Vite, ESLint, Jest, Cypress
- **Categories**: Frontend Technologies, Programming Languages, Frameworks & Libraries, Tools & Workflow

### ⚙️ **Backend Developer**
- **Skills**: Node.js, Express, NestJS, MongoDB, PostgreSQL, Docker
- **Tools**: AWS, Kubernetes, Jenkins, GitHub Actions
- **Categories**: Backend Technologies, Programming Languages, Databases, DevOps & Tools

### 🔄 **Fullstack Developer**
- **Skills**: React, Node.js, TypeScript, MongoDB, Express, Next.js
- **Tools**: Docker, AWS, Vercel, Git, CI/CD
- **Categories**: Frontend, Backend, Databases, DevOps & Tools

## 📊 Update Strategies

### 🏗️ **Complete Rebuild**
**Khi nào sử dụng**: 
- Thay đổi role chính (mobile → frontend)
- Thay đổi tên lớn
- Thay đổi skill stack lớn (>10 skills mới)

**Hành động**:
- Xây dựng lại toàn bộ portfolio
- Áp dụng template mới theo role
- Phân loại lại toàn bộ skills
- Cập nhật about section

### 🔄 **Comprehensive Update**
**Khi nào sử dụng**:
- Có đầy đủ thông tin personal, skills, experience
- Không có thay đổi role lớn
- Muốn cập nhật toàn diện

**Hành động**:
- Cập nhật thông tin cá nhân
- Cập nhật skills với categorization
- Cập nhật experience và projects
- Giữ nguyên structure hiện tại

### ✏️ **Selective Update**
**Khi nào sử dụng**:
- Chỉ có một phần thông tin
- Cập nhật nhỏ, không ảnh hưởng lớn
- Test hoặc partial update

**Hành động**:
- Chỉ cập nhật các phần có dữ liệu
- Không thay đổi structure
- An toàn với validation

## 🛡️ An toàn & Backup

- **Auto Backup**: Tự động tạo backup trước mỗi update
- **Timestamp**: Backup với timestamp để dễ quản lý
- **Quick Restore**: Khôi phục nhanh từ backup gần nhất
- **Validation**: Kiểm tra dữ liệu trước khi áp dụng

## 🎯 Examples

### Ví dụ 1: Mobile Developer CV
```bash
# CV: "CV_Mobile Developer_Đăng Cao Vỹ.pdf"
npm run cv:analyze
# → Detect: role=mobile, language=vietnamese, techs=[Swift, Kotlin, Flutter...]

npm run cv:update -- -p
# → Strategy: complete_rebuild (role change detected)
# → Template: Mobile Developer with categorized skills
```

### Ví dụ 2: Update thông tin cá nhân
```bash
# CV với cùng role nhưng contact info mới
npm run cv:update -- -p
# → Strategy: comprehensive_update  
# → Update: personal info + skills + experience
```

### Ví dụ 3: So sánh 2 version CV
```bash
npm run cv:compare -- --file1 "cv-2023.pdf" --file2 "cv-2024.pdf"
# → Shows: skill differences, experience changes, role evolution
```

## 🔧 Cấu trúc Project

```
scripts/
├── universalParser.js      # Universal CV Parser
├── intelligentUpdater.js   # Intelligent Source Updater  
├── universalCLI.js         # CLI Interface
├── updatePortfolio.js      # Legacy updater (backward compatibility)
└── testUpdate.js           # Safe testing tool

src/
└── App.jsx                 # Portfolio source (auto-updated)

backups/                    # Auto-generated backups
├── App-2025-01-01T12-00-00-000Z.jsx
└── App-2025-01-02T15-30-00-000Z.jsx
```

## 📝 Workflow Chuẩn

1. **Chuẩn bị CV mới** (PDF format)
2. **Phân tích CV**: `npm run cv:analyze`
3. **Preview thay đổi**: `npm run cv:update -- -p`
4. **Confirm & Update**: Chọn "Yes" để apply
5. **Kiểm tra kết quả**: `npm run dev`
6. **Build production**: `npm run build`

## 🚀 Tương lai

- [ ] Support thêm format CV (Word, HTML)
- [ ] AI-powered content generation
- [ ] Multi-language portfolio generation
- [ ] Theme templates based on role
- [ ] Integration với job platforms
- [ ] Real-time CV updates

---

**Made with ❤️ for Vietnamese Developers**

*Hệ thống này được thiết kế để hỗ trợ developers Việt Nam dễ dàng tạo và cập nhật portfolio chuyên nghiệp từ CV của mình.*
