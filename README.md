# 메모 앱

Next.js와 Prisma를 사용한 메모 애플리케이션입니다.

## 기능

- 🔐 회원가입 및 로그인
- 📝 메모 생성, 읽기, 수정, 삭제 (CRUD)
- 🎨 Retro Arcade 테마 디자인 시스템
- 🗄️ SQLite 데이터베이스
- 🔒 사용자별 메모 관리

## 기술 스택

- **프레임워크**: Next.js 15 (App Router)
- **언어**: TypeScript
- **데이터베이스**: SQLite
- **ORM**: Prisma
- **인증**: NextAuth.js
- **UI**: shadcn/ui + Tailwind CSS
- **스타일링**: Tailwind CSS

## 시작하기

### 1. 의존성 설치

```bash
npm install
```

### 2. 환경 변수 설정

`.env` 파일을 생성하고 다음 내용을 추가하세요:

```env
DATABASE_URL="file:./dev.db"
NEXTAUTH_SECRET="your-secret-key-change-this-in-production"
NEXTAUTH_URL="http://localhost:3000"
```

### 3. 데이터베이스 마이그레이션

```bash
npx prisma migrate dev
```

### 4. 개발 서버 실행

```bash
npm run dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000)을 열어 애플리케이션을 확인하세요.

## 프로젝트 구조

```
├── app/
│   ├── api/
│   │   ├── auth/
│   │   │   ├── [...nextauth]/route.ts  # NextAuth API
│   │   │   └── signup/route.ts         # 회원가입 API
│   │   └── memos/
│   │       ├── route.ts                # 메모 목록/생성 API
│   │       └── [id]/route.ts           # 메모 조회/수정/삭제 API
│   ├── auth/
│   │   ├── signin/page.tsx             # 로그인 페이지
│   │   └── signup/page.tsx             # 회원가입 페이지
│   ├── layout.tsx                      # 루트 레이아웃
│   ├── page.tsx                        # 메인 페이지 (메모 목록)
│   ├── providers.tsx                   # 프로바이더
│   └── globals.css                     # 글로벌 스타일
├── components/
│   └── ui/                             # shadcn UI 컴포넌트
├── lib/
│   ├── auth.ts                         # NextAuth 설정
│   ├── prisma.ts                       # Prisma 클라이언트
│   └── utils.ts                        # 유틸리티 함수
├── prisma/
│   └── schema.prisma                   # 데이터베이스 스키마
└── types/
    └── next-auth.d.ts                  # NextAuth 타입 정의
```

## 사용 방법

1. **회원가입**: `/auth/signup`에서 새 계정을 만듭니다.
2. **로그인**: `/auth/signin`에서 로그인합니다.
3. **메모 작성**: 메인 페이지에서 "새 메모" 버튼을 클릭하여 메모를 작성합니다.
4. **메모 수정**: 각 메모 카드의 연필 아이콘을 클릭하여 수정합니다.
5. **메모 삭제**: 각 메모 카드의 휴지통 아이콘을 클릭하여 삭제합니다.

## 라이선스

MIT

