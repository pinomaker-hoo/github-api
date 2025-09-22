# GitHub API 조회 애플리케이션

이 애플리케이션은 GitHub API를 사용하여 특정 레포지토리의 다양한 정보(커밋, 이슈, PR, 릴리스 등)를 가져오는 Node.js 애플리케이션입니다.

## 목차

- [설치 가이드](#설치-가이드)
- [실행 가이드](#실행-가이드)
- [GitHub 토큰 발급 방법](#github-토큰-발급-방법)
- [GitHub API 리스트](#github-api-리스트)

## 설치 가이드

1. 저장소 클론
```bash
git clone [저장소 URL]
cd [프로젝트 폴더명]
```

2. 의존성 패키지 설치
```bash
npm install
```

3. 환경 변수 설정
`.env` 파일을 생성하고 GitHub 토큰을 추가합니다:
```bash
GITHUB_TOKEN=your_github_token_here
```

## 실행 가이드

다음 명령어로 애플리케이션을 실행합니다:

```bash
node index.js <API 종류> <소유자> <레포지토리명> [페이지당 결과 수] [페이지 번호]
```

### API 종류:
- `commits`: 커밋 목록 조회
- `repo`: 레포지토리 정보 조회
- `issues`: 이슈 목록 조회
- `pulls`: 풀 리퀘스트 목록 조회
- `releases`: 릴리스 목록 조회

### 예시:
```bash
# 커밋 목록 조회
node index.js commits octocat hello-world 10 1

# 레포지토리 정보 조회
node index.js repo octocat hello-world

# 이슈 목록 조회
node index.js issues octocat hello-world 20 1

# 풀 리퀘스트 목록 조회
node index.js pulls octocat hello-world

# 릴리스 목록 조회
node index.js releases octocat hello-world
```

### 매개변수 설명:
- `API 종류`: 조회할 API 유형 (commits, repo, issues, pulls, releases)
- `소유자`: GitHub 계정 또는 조직 이름
- `레포지토리명`: 조회할 레포지토리 이름
- `페이지당 결과 수`: (선택) 한 페이지에 표시할 결과 수 (기본값: 30)
- `페이지 번호`: (선택) 조회할 페이지 번호 (기본값: 1)

## GitHub 토큰 발급 방법

GitHub API를 사용하기 위해서는 개인 액세스 토큰(Personal Access Token)이 필요합니다. 다음 단계를 통해 토큰을 발급받을 수 있습니다:

1. GitHub 계정으로 로그인합니다.
2. 우측 상단의 프로필 아이콘을 클릭한 후 `Settings`(설정)을 선택합니다.
3. 좌측 사이드바 하단에서 `Developer settings`(개발자 설정)을 클릭합니다.
4. `Personal access tokens`(개인 액세스 토큰)을 클릭한 후 `Tokens (classic)`을 선택합니다.
5. `Generate new token`(새 토큰 생성) 버튼을 클릭하고 필요한 경우 `Generate new token (classic)`을 선택합니다.
6. 토큰 이름을 입력하고 유효 기간을 설정합니다.
7. 권한 범위에서 최소한 `repo` 권한을 선택합니다 (비공개 레포지토리 접근 시 필요).
8. 페이지 하단의 `Generate token`(토큰 생성) 버튼을 클릭합니다.
9. 생성된 토큰을 복사하여 `.env` 파일에 붙여넣습니다. **중요: 이 토큰은 한 번만 표시되므로 안전한 곳에 저장해두세요.**

## GitHub API 리스트

이 애플리케이션에서는 다음과 같은 GitHub API를 사용합니다:

### 1. 레포지토리 커밋 조회 API

```
GET /repos/{owner}/{repo}/commits
```

#### 매개변수:
- `owner`: 레포지토리 소유자 (사용자 또는 조직)
- `repo`: 레포지토리 이름
- `per_page`: 페이지당 결과 수 (최대 100)
- `page`: 페이지 번호

#### 응답 예시:
```json
[
  {
    "sha": "6dcb09b5b57875f334f61aebed695e2e4193db5e",
    "commit": {
      "author": {
        "name": "사용자 이름",
        "email": "user@example.com",
        "date": "2011-04-14T16:00:49Z"
      },
      "message": "커밋 메시지"
    }
  }
]
```

### 2. 레포지토리 정보 조회 API

```
GET /repos/{owner}/{repo}
```

#### 매개변수:
- `owner`: 레포지토리 소유자 (사용자 또는 조직)
- `repo`: 레포지토리 이름

#### 응답 예시:
```json
{
  "name": "레포지토리 이름",
  "owner": {
    "login": "소유자 이름"
  },
  "description": "레포지토리 설명",
  "html_url": "https://github.com/owner/repo",
  "stargazers_count": 42,
  "forks_count": 20,
  "open_issues_count": 5,
  "language": "JavaScript",
  "created_at": "2020-01-01T00:00:00Z",
  "updated_at": "2020-02-01T00:00:00Z"
}
```

### 3. 레포지토리 이슈 목록 API

```
GET /repos/{owner}/{repo}/issues
```

#### 매개변수:
- `owner`: 레포지토리 소유자 (사용자 또는 조직)
- `repo`: 레포지토리 이름
- `per_page`: 페이지당 결과 수 (최대 100)
- `page`: 페이지 번호
- `state`: 이슈 상태 (open, closed, all)

#### 응답 예시:
```json
[
  {
    "number": 1,
    "title": "이슈 제목",
    "state": "open",
    "user": {
      "login": "사용자 이름"
    },
    "created_at": "2020-01-01T00:00:00Z",
    "html_url": "https://github.com/owner/repo/issues/1"
  }
]
```

### 4. 레포지토리 풀 리퀘스트 목록 API

```
GET /repos/{owner}/{repo}/pulls
```

#### 매개변수:
- `owner`: 레포지토리 소유자 (사용자 또는 조직)
- `repo`: 레포지토리 이름
- `per_page`: 페이지당 결과 수 (최대 100)
- `page`: 페이지 번호
- `state`: PR 상태 (open, closed, all)

#### 응답 예시:
```json
[
  {
    "number": 1,
    "title": "PR 제목",
    "state": "open",
    "user": {
      "login": "사용자 이름"
    },
    "created_at": "2020-01-01T00:00:00Z",
    "html_url": "https://github.com/owner/repo/pull/1"
  }
]
```

### 5. 레포지토리 릴리스 목록 API

```
GET /repos/{owner}/{repo}/releases
```

#### 매개변수:
- `owner`: 레포지토리 소유자 (사용자 또는 조직)
- `repo`: 레포지토리 이름
- `per_page`: 페이지당 결과 수 (최대 100)
- `page`: 페이지 번호

#### 응답 예시:
```json
[
  {
    "name": "릴리스 이름",
    "tag_name": "v1.0.0",
    "author": {
      "login": "사용자 이름"
    },
    "created_at": "2020-01-01T00:00:00Z",
    "html_url": "https://github.com/owner/repo/releases/tag/v1.0.0",
    "assets": [
      {
        "name": "파일 이름",
        "download_count": 42
      }
    ]
  }
]
```

더 많은 GitHub API는 [GitHub REST API 공식 문서](https://docs.github.com/en/rest)에서 확인할 수 있습니다.
