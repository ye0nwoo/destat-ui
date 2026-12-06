import { SendIcon, User2Icon } from "lucide-react";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "~/components/ui/card";
import { Button } from "~/components/ui/button";
import { Form, Link } from "react-router";
import MessageBubble from "../components/message-bubble";
import { Input } from "~/components/ui/input";
import type { Route } from "./+types/survey";
import { useAccount, useReadContract, useWriteContract } from "wagmi";
import { SURVEY_ABI } from "../constant";
import { useEffect, useState } from "react";

export const action = async ({ request }: Route.ActionArgs) => {
  const formData = await request.formData();
  const answers = Object.fromEntries(formData);
  console.log(Object.values(answers).map((str) => Number(str)));
};

interface Questions {
  question: string;
  options: string[];
}
const questions: Questions[] = [
  {
    question: "가장 선호하는 프론트엔드 개발 기술은 무엇인가요?",
    options: ["React", "Vue.js", "Angular", "Svelte"],
  },
  {
    question: "평소 개발할 때 주로 사용하는 주력 운영체제(OS)는 무엇인가요?",
    options: ["macOS", "Windows", "Linux", "ChromeOS"],
  },
  {
    question: "가장 선호하는 코드 에디터 또는 IDE는 무엇인가요?",
    options: ["VS Code", "WebStorm", "Vim", "IntelliJ IDEA"],
  },
  {
    question: "가장 선호하는 백엔드 언어는 무엇인가요?",
    options: ["Node.js (JavaScript/TypeScript)", "Python", "Java", "Go"],
  },
  {
    question: "버전 관리 시스템으로 주로 어떤 것을 사용하시나요?",
    options: ["Git / GitHub", "GitLab", "Bitbucket", "SVN"],
  },
  {
    question: "주로 이용하는 AI 코딩 보조 도구가 있으신가요?",
    options: ["GitHub Copilot", "ChatGPT", "Claude", "사용하지 않음"],
  },
  {
    question: "가장 선호하는 CSS 스타일링 방식은 무엇인가요?",
    options: [
      "Tailwind CSS",
      "Styled Components",
      "CSS Modules",
      "Plain CSS / SCSS",
    ],
  },
  {
    question: "선호하는 프로젝트 배포 및 호스팅 플랫폼은 어디인가요?",
    options: ["Vercel", "Netlify", "AWS", "GitHub Pages"],
  },
  {
    question: "개발 공부를 할 때 주로 어떤 방식을 선호하시나요?",
    options: [
      "공식문서 및 텍스트 독학",
      "유튜브 및 온라인 강의",
      "부트캠프 및 오프라인 모임",
      "토이 프로젝트 직접 구현",
    ],
  },
  {
    question: "가장 중요하게 생각하는 개발자 역량은 무엇인가요?",
    options: [
      "문제 해결 능력",
      "코드 가독성 및 유지보수성",
      "새로운 기술 습득 속도",
      "원활한 커뮤니케이션",
    ],
  },
];

export default function Survey({ params }: Route.ComponentProps) {
  const { data: questions } = useReadContract({
    address: params.surveyId as `0x${string}`,
    abi: SURVEY_ABI,
    functionName: "getQuestions",
    args: [],
  });
  const { data: title } = useReadContract({
    address: params.surveyId as `0x${string}`,
    abi: SURVEY_ABI,
    functionName: "title",
    args: [],
  });
  const { data: description } = useReadContract({
    address: params.surveyId as `0x${string}`,
    abi: SURVEY_ABI,
    functionName: "description",
    args: [],
  });
  const { writeContract } = useWriteContract();
  const { address } = useAccount();

  const submitAnswer = (e: React.FormEvent<HTMLFormElement>) => {
    if (!address) {
      alert("Please connect wallet first");
      return;
    }
    const formData = new FormData(e.currentTarget);
    const answers: number[] = [];
    for (const value of formData.values()) {
      answers.push(Number(value));
    }
    writeContract({
      address: params.surveyId as `0x${string}`,
      abi: SURVEY_ABI,
      functionName: "submitAnswer",
      args: [
        {
          respondent: address,
          answers,
        },
      ],
    });
  };

  const { data: answers } = useReadContract({
    address: params.surveyId as `0x${string}`,
    abi: SURVEY_ABI,
    functionName: "getAnswers",
    args: [],
  });
  const { data: target } = useReadContract({
    address: params.surveyId as `0x${string}`,
    abi: SURVEY_ABI,
    functionName: "targetNumber",
    args: [],
  });
  const [counts, setCounts] = useState<Number[][]>([]);
  const [isAnswered, setIsAnswered] = useState(false);

  const countAnswers = () => {
    // 0:[1,0,0]
    // 1:[0,0,1]
    if (!target) return;
    return questions?.map((q, i) => {
      const count = Array.from({ length: q.options.length }).fill(
        0,
      ) as number[];
      answers?.map((answer) => count[answer.answers[i]]++);
      // return count;
      return count.map((n) => (n / Number(target)) * 100);
    });
  };

  useEffect(() => {
    if (!answers || !questions || !address) {
      return;
    }
    for (const answer of answers) {
      if (answer.respondent === address) {
        setCounts(countAnswers() || []);
        setIsAnswered(true);
        return;
      }
    }
  }, [answers, address, target]);

  return (
    <div className="grid grid-cols-3 w-screen gap-3">
      <Card className="col-span-2">
        <CardHeader>
          <CardTitle className="font-extrabold text-3xl">{title} </CardTitle>
          <CardDescription>{description} </CardDescription>
        </CardHeader>
        {isAnswered ? (
          <CardContent className="obverflow-y-auto h-[70vh]">
            <h1 className="font-semibold text-xl pb-4">Survey Progress</h1>
            <div className="gap-5 grid grid-cols-2">
              {questions?.map((q, i) => (
                <div className="flex flex-col">
                  <h1 className="font-bold">{q.question}</h1>
                  <div className="flex flex-col pl-2 gap-1">
                    {q.options.map((o, j) => (
                      <div className="flex flex-row justify-center items-center relative">
                        <div className="left-2 absolute text-xs font-semibold">
                          {o}
                        </div>
                        <div className="w-full bg-gray-200 h-5 rounded-full overflow-hidden">
                          <div className="bg-blue-400 w-14 h-5 rounded-full"></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        ) : (
          <CardContent>
            <Form onSubmit={submitAnswer} className="grid grid-cols-2">
              {questions?.map((q, i) => (
                <div className="flex flex-col">
                  <span className="mt-5 mb-1">{q.question}</span>
                  {q.options.map((o, j) => (
                    <label className="flex items-center gap-1">
                      <Input
                        type="radio"
                        name={i.toString()}
                        value={j.toString()}
                        className="hidden peer"
                      ></Input>
                      <span className="w-4 h-4 rounded-full border-2 peer-checked:bg-primary"></span>
                      <span className="font-semibold">{o}</span>
                    </label>
                  ))}
                </div>
              ))}
              <Button type="submit" className="w-full mt-5">
                Submit
              </Button>
            </Form>
          </CardContent>
        )}
      </Card>

      <Card className="col-span-1 flex flex-col">
        <CardHeader>
          <CardTitle>Live Chat</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-5 overflow-y-auto h-[70vh]">
          {Array.from({ length: 20 }).map((_, i) => (
            <MessageBubble sender={i % 2 == 0} />
          ))}
        </CardContent>
        <CardFooter className="w-full">
          <Form className="flex flex-row items-center relative w-full">
            <input
              type="text"
              placeholder="Type a message..."
              className="border-1 w-full h-8 rounded-2xl px-2 text-xs"
            />
            <Button className="flex flex-row justify-center items-center w-6 h-6 absolute right-2">
              <SendIcon />
            </Button>
          </Form>
        </CardFooter>
      </Card>
    </div>
  );
}
