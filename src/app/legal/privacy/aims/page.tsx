import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "NEXSPACE AIMS プライバシーポリシー | NEXSPACE",
  description:
    "Windows デスクトップアプリケーション「NEXSPACE AIMS」におけるデータの取り扱いおよびプライバシーポリシーです。",
};

const updatedAt = "2026年12月8日";

const sections = [
  {
    title: "1. 端末内で完結する処理と外部サーバー非送信",
    content:
      "Windows デスクトップアプリケーション「NEXSPACE AIMS」（以下「本アプリ」）は、重要フォルダの監視・保護、異常挙動検知（Isolation Forest × Jev型MLP）、および監査ログ記録のすべてをお使いの PC 内部のみで完結して実行します。\n\n開発者（NEXSPACE）のサーバー、外部のクラウド保存・解析サーバー、または外部の会話型 LLM（AI API）へ、監視対象ファイルの内容、プロセス一覧、通信メタデータ、設定情報、および監査ログ等を送信することは一切ありません。",
  },
  {
    title: "2. 端末内に保存されるデータ",
    content:
      "本アプリが動作のために保存するデータは、すべてご利用者自身の PC 内（%LOCALAPPDATA%\\jp.nexspace.aims\\）にのみローカル保存されます。\n\n・設定・保護状態ファイル（defense-state.json / allowlist.json 等）：セーフデフォルト設定、自動保護設定、ユーザーが承認した SHA-256 許可リストを保存します。\n・ローカル AI モデル状態（ai-state.json）：端末内プロセス特徴量からローカル学習した非言語 AI モデルの状態を保存します。\n・保護退避領域（Quarantine Vault）：ユーザーが手動で退避したファイル、またはユーザーが自動退避を有効化した際の退避データおよび復元用プレイメージを保存します。\n・監査ログ（audit.jsonl および audit-archive-NNNN.jsonl）：SHA-256 ハッシュチェーンで連結された操作・検知・状態記録を保存します（10 MiB または 20,000 件ごとに自動ローテーション、最大 12 アーカイブ世代）。\n\nなお、保護対象フォルダの即時自動復元のために取得するファイルスナップショット（ShadowStore）は実行時のメモリ上（合計最大 32 MiB 上限）でのみ保持され、外部へ送信されません。",
  },
  {
    title: "3. 取得・収集しない情報",
    content:
      "氏名・住所・電話番号・クレジットカード番号等の決済情報、ブラウザの閲覧履歴全体、アカウントパスワード、キー入力内容、ネットワーク通信の本文（パケットペイロード）、広告識別子、位置情報、連絡先、クラッシュレポートおよび利用状況テレメトリは一切取得・送信しません。\n\nまた、本アプリには広告配信 SDK および外部アクセス解析 SDK を組み込んでいません。",
  },
  {
    title: "4. Windows 権限（runFullTrust・Win32 API）の利用目的",
    content:
      "・重要フォルダ監視および自動復元（FindFirstChangeNotificationW / GetFileInformationByHandle）：ユーザーが指定した保護対象フォルダの変更・削除・ディレクトリ差し替えを検知し、ShadowStore から元のファイルを復元するために使用します。\n・ローカルプロセスおよび通信状態メタデータの取得（Win32 ToolHelp / IP Helper API）：稼働中プロセスの識別情報およびローカルソケット接続状態を取得し、端末内 AI モデルによる異常検知および監視画面表示を行うために使用します（通信本文は取得しません）。\n・保護退避管理および任意の OS 自動起動登録（HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\Run）：ユーザー操作による退避・復元・SHA-256 許可リスト管理、およびユーザーが詳細画面で ON にした場合のトレイ最小化起動（--minimized）登録のために使用します。",
  },
  {
    title: "5. 開発者・第三者への提供や販売の禁止",
    content:
      "本アプリは外部サーバーへの通信およびデータ送信を一切行わない設計であるため、開発者（NEXSPACE）によるデータの閲覧・収集、および第三者への提供・販売・広告利用は一切行いません。",
  },
  {
    title: "6. ご利用者による管理・制御・完全削除",
    content:
      "・セーフデフォルト設定：新規導入時の初期設定では「自動保護退避」および「危険プロセス自動停止」は無効（OFF）となっており、通知およびユーザーが指定した保護フォルダの自動復元のみ有効です。詳細画面からいつでも個別に切り替えできます。\n・学習除外設定および許可リスト：詳細画面の「学習除外設定」からプライバシー対象経路や秘密鍵ファイル等をローカル AI 学習対象から除外でき、「自律遮断・保護退避領域」から SHA-256 許可リストの追加・解除および「許可して復元」を行えます。\n・完全削除：アプリのアンインストールおよびデータフォルダ（%LOCALAPPDATA%\\jp.nexspace.aims\\）の削除（OS 自動起動を有効にしていた場合は、アンインストール前に詳細画面でトグルを OFF に設定）により、すべてのローカルデータを完全に消去できます。",
  },
  {
    title: "7. お問い合わせ窓口",
    content: `本製品におけるデータの取扱いに関するお問い合わせは、${siteConfig.email} までご連絡ください。`,
  },
  {
    title: "8. 改定手続",
    content:
      "本ポリシーを変更する場合は、本ページに変更後の内容を掲載します。重要な変更がある場合は、ストアの更新情報等でお知らせいたします。",
  },
];

const englishSummary = [
  "NEXSPACE AIMS is a 100% local Windows protected-folder integrity and behavioral anomaly monitoring application developed by NEXSPACE. It never transmits, uploads, sells, or shares any user data with NEXSPACE or any third-party cloud server or external LLM.",
  "Local-Only Storage: All configuration, local non-LLM AI model states (Isolation Forest and MLP), optional quarantine vault files, SHA-256 allowlists, and hash-chained audit logs (audit.jsonl and linked archives) remain strictly on the user's own device under %LOCALAPPDATA%\\jp.nexspace.aims\\.",
  "Zero Telemetry & Zero Payload Inspection: NEXSPACE AIMS does not collect personal contact details, payment information, browser history, keystrokes, network packet payloads, location data, crash telemetry, or advertising identifiers. No ad or analytics SDKs are included.",
  "Purpose of Windows runFullTrust Capability: Used solely on-device for Win32 folder change notifications and handle identity checks (FindFirstChangeNotificationW / GetFileInformationByHandle), local process/socket metadata inspection (without payload capture), user-approved quarantine/allowlist actions, and optional user-level HKCU Run startup registration (--minimized).",
  "User Control & Complete Removal: Automated quarantine and process termination are disabled by default (safe defaults). Users can configure exclusions and allowlists in-app and remove all local data by uninstalling the app and deleting %LOCALAPPDATA%\\jp.nexspace.aims\\.",
];

export default function AimsPrivacyPage() {
  return (
    <div className="mx-auto w-full max-w-4xl py-12 md:py-20">
      <p className="mb-3 text-sm font-bold text-sky-700">NEXSPACE AIMS</p>
      <h1 className="mb-6 border-b border-slate-200 pb-4 text-3xl font-bold text-slate-950">
        プライバシーポリシー
      </h1>

      <p className="mb-10 text-sm leading-relaxed text-slate-700">
        本ポリシーは、Windows デスクトップアプリケーション「NEXSPACE AIMS」におけるデータの取扱いについて定めるものです。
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
