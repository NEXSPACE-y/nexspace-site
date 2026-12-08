import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "AI Bridge プライバシーポリシー | NEXSPACE",
  description:
    "AI Bridge（ブラウザ拡張機能・Windows ローカルアプリ）におけるデータの取り扱いおよびプライバシーポリシーです。",
};

const updatedAt = "2026年12月8日";

const sections = [
  {
    title: "1. 端末内で管理する情報と開発者サーバー非送信",
    content:
      "ブラウザ拡張機能「AI Bridge」（以下「本拡張機能」）および連携する Windows ローカルアプリ「AI Bridge」（以下「本本体アプリ」）は、記憶データの保存・検索・中継処理をすべてお使いの PC 内部（ループバックアドレス http://127.0.0.1）で行います。\n\n・対象サイト上の会話テキスト（ChatGPT・Claude・Gemini のチャット画面）：PC 内のローカル SQLite データベース（%LOCALAPPDATA%\\AIBridge\\data\\）に保存します。\n・接続設定情報（認証トークン・接続ポート番号・一時停止フラグ・ローカル DOM 修復用セレクタキャッシュ）：ブラウザの chrome.storage.local にのみ保存します。\n\n開発者（NEXSPACE）のサーバーや第三者のクラウド保存・解析サーバーへ会話データや認証情報を送信することは一切ありません。",
  },
  {
    title: "2. 送信先 AI サービスへの文脈送信について",
    content:
      "本拡張機能のクロス AI 記憶連携が有効な状態でチャットを送信すると、PC 内のローカルデータベースから抽出された他の AI での関連会話文脈がプロンプトの先頭に付与され、ユーザーが現在操作している送信先 AI サービス（ChatGPT / Claude / Gemini）のサーバーへ送信されます。\n\n他社 AI サービスへ渡したくない機密情報や社外秘情報を取り扱う場合は、事前に拡張機能ポップアップまたはタスクトレイの一時停止機能、もしくは除外ワークスペース設定をご利用ください。",
  },
  {
    title: "3. 取得しない情報",
    content:
      "対象 AI 3 サイト以外の閲覧履歴全体、アカウントパスワード、クレジットカード番号等の決済情報、広告識別子、位置情報、連絡先は取得しません。広告および外部アクセス解析の SDK も組み込んでいません。",
  },
  {
    title: "4. ブラウザ拡張の権限の使用理由",
    content:
      "・storage：ローカルコアへの接続トークン、接続ポート番号、一時停止設定、自己修復用 CSS セレクタをブラウザ内に保存するために使用します。\n・https://chatgpt.com/*、https://claude.ai/*、https://gemini.google.com/*：対象 AI チャット画面で、ユーザー送信時の関連記憶の付与および返答内容のローカル保存を行うためにのみ使用します。\n・http://127.0.0.1/*：ユーザー自身の PC 内で稼働する AI Bridge ローカルコアと通信するためにのみ使用します。",
  },
  {
    title: "5. 開発者・第三者への提供や販売の禁止",
    content:
      "AI Bridge は開発者（NEXSPACE）のサーバーや広告・解析事業者のサーバーへデータを送信しないため、開発者によるデータの閲覧・収集・第三者への販売・広告利用は一切行いません。\n\nなお、ユーザーが明示的に送信操作を行った際に送信先 AI サービスへ送られたプロンプト（付与された関連記憶を含む）の取り扱いは、送信先各 AI サービス提供元（OpenAI・Anthropic・Google）の規約およびプライバシーポリシーに従います。",
  },
  {
    title: "6. データの確認・一時停止・削除",
    content:
      "・一時停止：拡張機能ポップアップまたはタスクトレイから、いつでも収集および送信先 AI への自動付与を一時停止できます。\n・閲覧・検索・個別削除・全消去：拡張機能の「記憶の閲覧・削除・詳細設定を開く」画面から、保存済み履歴の確認、1 件ごとの削除、および全データの一括消去が可能です。\n・完全削除：拡張機能のアンインストールおよび %LOCALAPPDATA%\\AIBridge\\ フォルダの削除により、すべてのローカルデータを完全に消去できます。",
  },
  {
    title: "7. お問い合わせ窓口",
    content: `本製品におけるデータの取扱いに関するお問い合わせは、${siteConfig.email} までご連絡ください。`,
  },
  {
    title: "8. 改定手続",
    content:
      "本ポリシーを変更する場合は、本ページに変更後の内容を掲載します。重要な変更がある場合は、アプリの更新情報等でお知らせいたします。",
  },
];

const englishSummary = [
  "AI Bridge is a local-storage cross-AI memory bridge developed by NEXSPACE. The extension does not transmit, sell, or share any user data with NEXSPACE or any third-party cloud storage/analytics servers.",
  "Local Storage & Loopback Only: All indexing, search, and storage run inside the user's own Windows PC (%LOCALAPPDATA%\\AIBridge\\data\\) over http://127.0.0.1 using a user-configured authentication token.",
  "Transmission to Active AI Chat Providers: When the user submits a prompt while syncing is active, relevant excerpts retrieved from the local database are prepended to the prompt and sent to whichever AI service the user is actively using (ChatGPT / Claude / Gemini). Users should pause syncing or configure exclusions when handling confidential topics they do not want shared with another AI provider.",
  "Permissions: storage stores local preferences and auth tokens; host permissions for chatgpt.com, claude.ai, and gemini.google.com enable context capture and prompt injection; http://127.0.0.1/* connects solely to the local AI Bridge core.",
  "User Control & Deletion: Users can pause syncing anytime, inspect/delete individual memories, or clear all stored data directly from the extension's Options page.",
];

export default function AiBridgePrivacyPage() {
  return (
    <div className="mx-auto w-full max-w-4xl py-12 md:py-20">
      <p className="mb-3 text-sm font-bold text-sky-700">AI Bridge</p>
      <h1 className="mb-6 border-b border-slate-200 pb-4 text-3xl font-bold text-slate-950">
        プライバシーポリシー
      </h1>

      <p className="mb-10 text-sm leading-relaxed text-slate-700">
        本ポリシーは、ブラウザ拡張機能および Windows アプリケーション「AI Bridge」におけるデータの取扱いについて定めるものです。
        {siteConfig.legalName}全体の方針については
        <Link href="/legal/privacy" className="mx-1 text-sky-700 underline underline-offset-4">
          プライバシーポリシー
        </Link>
        をご覧ください。本ポリシーと全体方針の内容が異なる場合は、本製品に関しては本ポリシーが優先します。
      </p>

      <div className="space-y-10">
        {sections.map((section) => (
          <section key={section.title}>
            <h2 className="mb-3 text-lg font-bold text-slate-950">{section.title}</h2>
            <p className="whitespace-pre-wrap text-sm leading-relaxed text-slate-700">
              {section.content}
            </p>
          </section>
        ))}

        <section className="rounded-lg border border-slate-200 bg-slate-50 p-6">
          <h2 className="mb-3 text-lg font-bold text-slate-950">
            Privacy Policy Summary (English)
          </h2>
          <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-slate-700">
            {englishSummary.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p className="mt-4 text-xs text-slate-500">
            Contact: {siteConfig.legalName} ({siteConfig.email})
          </p>
        </section>
      </div>

      <p className="mt-16 text-xs text-slate-400">最終更新日：{updatedAt}</p>
      <p className="mt-2 text-xs text-slate-400">運営主体：{siteConfig.legalName}</p>
    </div>
  );
}
