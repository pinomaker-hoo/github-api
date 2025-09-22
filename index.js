/**
 * GitHub API 클라이언트 애플리케이션
 * 다양한 GitHub API를 사용하여 레포지토리 정보를 조회합니다.
 */

// 환경 변수 로드
require("dotenv").config();
// HTTP 요청을 위한 axios 라이브러리 로드
const axios = require("axios");

// GitHub API 설정
const GITHUB_API_URL = "https://api.github.com"; // GitHub API 기본 URL
const GITHUB_TOKEN = process.env.GITHUB_TOKEN; // .env 파일에서 토큰 로드

/**
 * 특정 GitHub 레포지토리의 커밋 목록을 가져옵니다.
 * @param {string} owner - 레포지토리 소유자 (사용자명 또는 조직명)
 * @param {string} repo - 레포지토리 이름
 * @param {number} [perPage=30] - 페이지당 커밋 수
 * @param {number} [page=1] - 페이지 번호
 * @returns {Promise<Array>} - 커밋 목록
 */
async function fetchCommits(owner, repo, perPage = 30, page = 1) {
  try {
    // API 엔드포인트 URL 구성
    const url = `${GITHUB_API_URL}/repos/${owner}/${repo}/commits`;

    // GitHub API 요청 수행
    const response = await axios.get(url, {
      headers: {
        Accept: "application/vnd.github.v3+json", // API 버전 지정
        ...(GITHUB_TOKEN && { Authorization: `token ${GITHUB_TOKEN}` }), // 인증 토큰 추가
      },
      params: {
        per_page: perPage, // 페이지당 결과 수
        page: page, // 페이지 번호
      },
    });

    // 응답 데이터 반환
    return response.data;
  } catch (error) {
    // 에러 처리
    console.error("Error fetching commits:", error.message);
    if (error.response) {
      console.error("Response status:", error.response.status);
      console.error("Response data:", error.response.data);
    }
    throw error; // 에러를 상위로 전파
  }
}

/**
 * 커밋 정보를 보기 좋게 출력합니다.
 * @param {Array} commits - 커밋 목록
 */
function displayCommits(commits) {
  console.log(`\nFound ${commits.length} commits:\n`);

  // 각 커밋 정보 출력
  commits.forEach((commit, index) => {
    // 필요한 데이터 추출
    const { sha, commit: commitData, author, committer } = commit;
    const shortSha = sha.substring(0, 7); // 짧은 커밋 해시
    const authorName = commitData.author.name; // 작성자 이름
    const date = new Date(commitData.author.date).toLocaleString(); // 날짜 형식화
    const message = commitData.message; // 커밋 메시지

    // 포맷에 맞춰 출력
    console.log(`[${index + 1}] Commit: ${shortSha}`);
    console.log(`    Author: ${authorName}`);
    console.log(`    Date: ${date}`);
    console.log(`    Message: ${message.split("\n")[0]}`);
    console.log("");
  });
}

/**
 * 레포지토리 정보를 조회합니다.
 * @param {string} owner - 레포지토리 소유자
 * @param {string} repo - 레포지토리 이름
 * @returns {Promise<Object>} - 레포지토리 정보
 */
async function fetchRepoInfo(owner, repo) {
  try {
    const url = `${GITHUB_API_URL}/repos/${owner}/${repo}`;

    const response = await axios.get(url, {
      headers: {
        Accept: "application/vnd.github.v3+json",
        ...(GITHUB_TOKEN && { Authorization: `token ${GITHUB_TOKEN}` }),
      },
    });

    return response.data;
  } catch (error) {
    console.error("Error fetching repository info:", error.message);
    if (error.response) {
      console.error("Response status:", error.response.status);
      console.error("Response data:", error.response.data);
    }
    throw error;
  }
}

/**
 * 레포지토리 정보를 출력합니다.
 * @param {Object} repoInfo - 레포지토리 정보
 */
function displayRepoInfo(repoInfo) {
  console.log("\n레포지토리 정보:\n");
  console.log(`이름: ${repoInfo.name}`);
  console.log(`소유자: ${repoInfo.owner.login}`);
  console.log(`설명: ${repoInfo.description || "설명 없음"}`);
  console.log(`URL: ${repoInfo.html_url}`);
  console.log(`스타: ${repoInfo.stargazers_count}`);
  console.log(`포크: ${repoInfo.forks_count}`);
  console.log(`이슈: ${repoInfo.open_issues_count}`);
  console.log(`언어: ${repoInfo.language || "지정되지 않음"}`);
  console.log(`생성일: ${new Date(repoInfo.created_at).toLocaleString()}`);
  console.log(
    `최근 업데이트: ${new Date(repoInfo.updated_at).toLocaleString()}`
  );
}

/**
 * 레포지토리 이슈 목록을 조회합니다.
 * @param {string} owner - 레포지토리 소유자
 * @param {string} repo - 레포지토리 이름
 * @param {number} [perPage=30] - 페이지당 이슈 수
 * @param {number} [page=1] - 페이지 번호
 * @returns {Promise<Array>} - 이슈 목록
 */
async function fetchIssues(owner, repo, perPage = 30, page = 1) {
  try {
    const url = `${GITHUB_API_URL}/repos/${owner}/${repo}/issues`;

    const response = await axios.get(url, {
      headers: {
        Accept: "application/vnd.github.v3+json",
        ...(GITHUB_TOKEN && { Authorization: `token ${GITHUB_TOKEN}` }),
      },
      params: {
        per_page: perPage,
        page: page,
        state: "all", // 모든 상태(open, closed)의 이슈 조회
      },
    });

    return response.data;
  } catch (error) {
    console.error("Error fetching issues:", error.message);
    if (error.response) {
      console.error("Response status:", error.response.status);
      console.error("Response data:", error.response.data);
    }
    throw error;
  }
}

/**
 * 이슈 목록을 출력합니다.
 * @param {Array} issues - 이슈 목록
 */
function displayIssues(issues) {
  console.log(`\nFound ${issues.length} issues:\n`);

  issues.forEach((issue, index) => {
    console.log(`[${index + 1}] 이슈: #${issue.number}`);
    console.log(`    제목: ${issue.title}`);
    console.log(`    상태: ${issue.state}`);
    console.log(`    작성자: ${issue.user.login}`);
    console.log(`    생성일: ${new Date(issue.created_at).toLocaleString()}`);
    console.log(`    URL: ${issue.html_url}`);
    console.log("");
  });
}

/**
 * 레포지토리 풀 리퀘스트 목록을 조회합니다.
 * @param {string} owner - 레포지토리 소유자
 * @param {string} repo - 레포지토리 이름
 * @param {number} [perPage=30] - 페이지당 PR 수
 * @param {number} [page=1] - 페이지 번호
 * @returns {Promise<Array>} - PR 목록
 */
async function fetchPulls(owner, repo, perPage = 30, page = 1) {
  try {
    const url = `${GITHUB_API_URL}/repos/${owner}/${repo}/pulls`;

    const response = await axios.get(url, {
      headers: {
        Accept: "application/vnd.github.v3+json",
        ...(GITHUB_TOKEN && { Authorization: `token ${GITHUB_TOKEN}` }),
      },
      params: {
        per_page: perPage,
        page: page,
        state: "all", // 모든 상태(open, closed, merged)의 PR 조회
      },
    });

    return response.data;
  } catch (error) {
    console.error("Error fetching pull requests:", error.message);
    if (error.response) {
      console.error("Response status:", error.response.status);
      console.error("Response data:", error.response.data);
    }
    throw error;
  }
}

/**
 * 풀 리퀘스트 목록을 출력합니다.
 * @param {Array} pulls - 풀 리퀘스트 목록
 */
function displayPulls(pulls) {
  console.log(`\nFound ${pulls.length} pull requests:\n`);

  pulls.forEach((pull, index) => {
    console.log(`[${index + 1}] PR: #${pull.number}`);
    console.log(`    제목: ${pull.title}`);
    console.log(`    상태: ${pull.state}`);
    console.log(`    작성자: ${pull.user.login}`);
    console.log(`    생성일: ${new Date(pull.created_at).toLocaleString()}`);
    console.log(`    URL: ${pull.html_url}`);
    console.log("");
  });
}

/**
 * 레포지토리 릴리스 목록을 조회합니다.
 * @param {string} owner - 레포지토리 소유자
 * @param {string} repo - 레포지토리 이름
 * @param {number} [perPage=30] - 페이지당 릴리스 수
 * @param {number} [page=1] - 페이지 번호
 * @returns {Promise<Array>} - 릴리스 목록
 */
async function fetchReleases(owner, repo, perPage = 30, page = 1) {
  try {
    const url = `${GITHUB_API_URL}/repos/${owner}/${repo}/releases`;

    const response = await axios.get(url, {
      headers: {
        Accept: "application/vnd.github.v3+json",
        ...(GITHUB_TOKEN && { Authorization: `token ${GITHUB_TOKEN}` }),
      },
      params: {
        per_page: perPage,
        page: page,
      },
    });

    return response.data;
  } catch (error) {
    console.error("Error fetching releases:", error.message);
    if (error.response) {
      console.error("Response status:", error.response.status);
      console.error("Response data:", error.response.data);
    }
    throw error;
  }
}

/**
 * 릴리스 목록을 출력합니다.
 * @param {Array} releases - 릴리스 목록
 */
function displayReleases(releases) {
  console.log(`\nFound ${releases.length} releases:\n`);

  releases.forEach((release, index) => {
    console.log(`[${index + 1}] 릴리스: ${release.name || release.tag_name}`);
    console.log(`    태그: ${release.tag_name}`);
    console.log(`    작성자: ${release.author.login}`);
    console.log(`    생성일: ${new Date(release.created_at).toLocaleString()}`);
    console.log(`    URL: ${release.html_url}`);
    console.log(
      `    다운로드 수: ${release.assets.reduce(
        (sum, asset) => sum + asset.download_count,
        0
      )}`
    );
    console.log("");
  });
}

/**
 * 애플리케이션의 메인 함수
 */
async function main() {
  // 명령행 인자 가져오기
  const args = process.argv.slice(2);

  // 인자가 부족한 경우 사용법 출력
  if (args.length < 1) {
    console.log(
      "Usage: node index.js <api-type> <owner> <repo> [perPage] [page]"
    );
    console.log("API Types: commits, repo, issues, pulls, releases");
    console.log("Example: node index.js commits octocat hello-world 10 1");
    process.exit(1);
  }

  // API 타입과 매개변수 파싱
  const apiType = args[0];
  const owner = args[1];
  const repo = args[2];
  const perPage = args[3] ? parseInt(args[3]) : 30;
  const page = args[4] ? parseInt(args[4]) : 1;

  try {
    // API 타입에 따라 다른 함수 호출
    switch (apiType) {
      case "commits":
        if (!owner || !repo) {
          console.log(
            "Usage: node index.js commits <owner> <repo> [perPage] [page]"
          );
          process.exit(1);
        }
        console.log(`Fetching commits for ${owner}/${repo}...`);
        const commits = await fetchCommits(owner, repo, perPage, page);
        displayCommits(commits);
        break;

      case "repo":
        if (!owner || !repo) {
          console.log("Usage: node index.js repo <owner> <repo>");
          process.exit(1);
        }
        console.log(`Fetching repository info for ${owner}/${repo}...`);
        const repoInfo = await fetchRepoInfo(owner, repo);
        displayRepoInfo(repoInfo);
        break;

      case "issues":
        if (!owner || !repo) {
          console.log(
            "Usage: node index.js issues <owner> <repo> [perPage] [page]"
          );
          process.exit(1);
        }
        console.log(`Fetching issues for ${owner}/${repo}...`);
        const issues = await fetchIssues(owner, repo, perPage, page);
        displayIssues(issues);
        break;

      case "pulls":
        if (!owner || !repo) {
          console.log(
            "Usage: node index.js pulls <owner> <repo> [perPage] [page]"
          );
          process.exit(1);
        }
        console.log(`Fetching pull requests for ${owner}/${repo}...`);
        const pulls = await fetchPulls(owner, repo, perPage, page);
        displayPulls(pulls);
        break;

      case "releases":
        if (!owner || !repo) {
          console.log(
            "Usage: node index.js releases <owner> <repo> [perPage] [page]"
          );
          process.exit(1);
        }
        console.log(`Fetching releases for ${owner}/${repo}...`);
        const releases = await fetchReleases(owner, repo, perPage, page);
        displayReleases(releases);
        break;

      default:
        console.log(
          "Unknown API type. Available types: commits, repo, issues, pulls, releases"
        );
        process.exit(1);
    }
  } catch (error) {
    console.error(
      "Failed to fetch data. Please check your inputs and try again."
    );
    process.exit(1);
  }
}

// Run the application
main();
