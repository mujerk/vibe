export const curriculum = [
  {
    id: 1,
    title: '1. CLI와 VS Code 연동하기',
    content: {
      explanation: [
        '효율적인 개발의 첫걸음은 개발 도구와 친숙해지는 것입니다. VS Code에 내장된 터미널(CLI)을 사용하면 코드 편집과 명령어 실행을 한 곳에서 할 수 있어 매우 편리합니다.',
        '이 과정을 통해 마우스 클릭 없이 키보드만으로 프로젝트를 제어하고 실행하는 방법을 익혀 개발의 "Vibe"를 느껴보세요.'
      ],
      steps: [
        {
          title: 'VS Code에서 터미널 열기',
          description: 'VS Code에서 새로운 터미널을 여는 단축키는 `Ctrl + `` (백틱) 입니다. 백틱 키는 보통 키보드 숫자 1 왼쪽에 있습니다. 이 단축키를 누르면 화면 하단에 터미널 창이 나타납니다.',
          code: null
        },
        {
          title: '기본 CLI 명령어 체험하기',
          description: '터미널에서 현재 폴더의 파일 목록을 확인하고, 폴더를 이동하는 등 기본적인 명령어를 실습해봅시다.',
          code: '# 현재 폴더의 파일 및 폴더 목록 보기 (list)\nls\n\n# public 폴더로 이동하기 (change directory)\ncd public\n\n# 다시 상위 폴더로 돌아오기\ncd ..'
        },
        {
          title: 'React 앱 실행하기',
          description: '이제 터미널에서 명령어를 입력하여 현재 React 프로젝트를 실행해봅시다. `npm start` 명령어는 이 프로젝트의 개발 서버를 시작합니다.',
          code: 'npm start'
        },
        {
            title: '실습 완료',
            description: '축하합니다! 이제 여러분은 VS Code와 CLI를 함께 사용하는 기본 방법을 익혔습니다. 앞으로 모든 프로젝트 실행과 관리는 이 터미널을 통해 진행하게 됩니다.',
            code: null
        }
      ]
    }
  },
  {
    id: 2,
    title: '2. Git & GitHub: 코드 버전 관리',
    content: {
      explanation: [
        'Git은 코드의 변경 사항을 추적하는 "버전 관리 시스템"입니다. 이를 통해 과거의 코드로 돌아가거나, 여러 개발자가 협업할 때 변경 내용을 쉽게 합칠 수 있습니다.',
        'GitHub는 Git으로 관리하는 프로젝트를 올려두는 "원격 저장소"이자, 다른 개발자들과 교류할 수 있는 소셜 플랫폼입니다. 내 코드를 안전하게 백업하고, 다른 사람들과 공유하며 협업하는 필수적인 도구입니다.'
      ],
      steps: [
        {
          title: 'Git 초기화',
          description: '현재 프로젝트 폴더를 Git이 관리하도록 설정합니다. 터미널에 아래 명령어를 입력하면 .git이라는 숨김 폴더가 생성됩니다.',
          code: 'git init'
        },
        {
          title: '변경 내용 스테이징',
          description: '프로젝트에서 변경된 모든 파일을 다음 버전에 포함시키도록 지정합니다. `.`은 모든 파일을 의미합니다.',
          code: 'git add .'
        },
        {
          title: '변경 내용 커밋',
          description: '스테이징된 파일들을 하나의 버전(커밋)으로 저장합니다. -m 플래그 뒤에 따옴표를 사용하여 해당 버전에 대한 설명을 요약해서 남깁니다.',
          code: 'git commit -m "첫 번째 커밋: 교육용 사이트 초기 설정"'
        },
        {
          title: 'GitHub 연동 및 푸시 (선택 사항)',
          description: 'GitHub에 새로운 저장소를 만든 후, 아래 명령어들을 사용하여 로컬 프로젝트를 원격 저장소와 연결하고 코드를 업로드(푸시)할 수 있습니다. (실제 사용 시에는 username과 reponame을 본인 것으로 변경해야 합니다.)',
          code: '# 원격 저장소 주소 추가\ngit remote add origin https://github.com/username/reponame.git\n\n# 기본 브랜치 이름 설정\ngit branch -M main\n\n# 원격 저장소로 코드 푸시\ngit push -u origin main'
        }
      ]
    }
  },
  {
    id: 3,
    title: '3. React 프로젝트 구조 파헤치기',
    content: {
      explanation: [
        'React 프로젝트는 정해진 구조 안에서 동작합니다. 각 파일과 폴더가 어떤 역할을 하는지 이해하면 코드를 체계적으로 관리하고, 원하는 파일을 쉽게 찾을 수 있습니다.'
      ],
      steps: [
        {
          title: 'node_modules 폴더',
          description: '프로젝트가 사용하는 모든 라이브러리(패키지)들이 설치되는 공간입니다. React, Webpack 등 수많은 코드들이 여기에 들어있습니다. 이 폴더는 용량이 매우 크고, `package.json`을 통해 언제든 다시 설치할 수 있으므로 Git으로 관리하지 않습니다. (.gitignore에 포함되어 있습니다.)',
          code: null
        },
        {
          title: 'public 폴더',
          description: '애플리케이션의 기본 HTML 파일과 아이콘, 이미지 등 정적 파일들이 위치합니다. 브라우저가 처음으로 불러오는 파일이 바로 `public/index.html` 입니다.',
          code: null
        },
        {
          title: 'src 폴더 (Source)',
          description: '우리가 작성하는 대부분의 코드가 이 폴더에 위치합니다. 컴포넌트(.js), 스타일시트(.css) 등 실제 애플리케이션의 로직과 디자인이 담기는 핵심 폴더입니다.',
          code: null
        },
        {
          title: 'package.json 파일',
          description: '프로젝트의 "신분증"과 같습니다. 프로젝트 이름, 버전, 사용된 라이브러리 목록(dependencies) 등이 JSON 형태로 기록되어 있습니다. `npm install` 명령어는 이 파일을 보고 필요한 라이브러리를 `node_modules`에 설치합니다.',
          code: null
        }
      ]
    }
  }
];
