import Link from "next/link";
import { lifecycleLabels, products } from "@/config/products";
import { siteConfig } from "@/config/site";

const product = products.find((item) => item.slug === "zelux");

const GITHUB_REPO_URL = "https://github.com/NEXSPACE-y/ZeLux";
const GITHUB_RELEASES_URL = "https://github.com/NEXSPACE-y/ZeLux/releases";
const GITHUB_ISSUES_URL = "https://github.com/NEXSPACE-y/ZeLux/issues";
const PRIVACY_POLICY_URL = "https://github.com/NEXSPACE-y/ZeLux/blob/main/PRIVACY.md";
const MICROSOFT_STORE_URL = "https://apps.microsoft.com/detail/9N8J8F5FFH0X";
// Microsoft Store 審査通過後に true へ切り替えると「Microsoft Storeで入手」リンクが有効になります。
const IS_STORE_PUBLISHED = false;

const features = [
  "2つの画面OFFモードをPCに合わせて自動判別＆ワンクリック切替（「作業を止めない」暗転＋輝度0%モード / 「画面を完全に消す」物理電源OFFモード）",
  "内蔵液晶（WMI）および外付けモニター（DDC/CI）の輝度自動低下・復帰時自動復元",
  "ワンクリックでのWindowsシステム音量ミュート切替＆状態リアルタイム同期",
  "タスクトレイ常駐・グローバルホットキー（Ctrl+Alt+O / Ctrl+Alt+M）・日英バイリンガルUI切替",
];

const useCases = [
  {
    title: "バックグラウンド作業を止めない離席",
    body: "大容量ダウンロード・ビルド・AI処理・リモート接続を止めずに画面だけ暗くして離席したいときに活用できます。",
  },
  {
    title: "ワンアクションで画面と音を静かに",
    body: "会議や急な来客時にワンクリック・ショートカット一発で画面と音を静かにしたいときに便利です。",
  },
];

const safety = [
  "外部ライブラリ・ネットワーク通信・テレメトリ一切なしの完全ローカル動作",
  "単一C#ソースファイル（Program.cs）構成でGitHub上で全ソースを公開・手元ビルド可能",
  "万一の異常終了時も次回起動時に元の輝度へ自動復元するフェイルセーフ搭載",
];

const environmentSpecs = [
  "OS：Windows 10（2004以降）/ Windows 11（64bit）",
  "配布形式：単体実行ファイル（GitHub Releases） / MSIXパッケージ（Microsoft Store）",
];

export default function ZeLuxPage() {
  if (!product) return null;

  return (
    <div className="w-full py-12 md:py-20">
      <section className="mb-14 border-l-4 border-sky-500 pl-4 md:pl-6">
        <div className="flex flex-wrap items-center gap-2">
          <p className="text-sm font-bold text-sky-700">{lifecycleLabels[product.lifecycle]}</p>
        </div>
        <h1 className="mt-3 text-4xl font-bold tracking-tight text-slate-950 md:text-6xl">{product.name}</h1>
        <p className="mt-3 text-lg font-semibold text-slate-600">裏の作業を止めずに、画面だけ消す。</p>
        <p className="mt-2 text-sm font-semibold uppercase tracking-wider text-slate-500">{product.subtitle}</p>
        <p className="mt-6 max-w-3xl text-base leading-relaxed text-slate-700 md:text-lg">
          {product.description}
        </p>
        <p className="mt-4 text-sm font-bold text-slate-500">無料（MIT License / OSS）</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href={GITHUB_REPO_URL}
            target="_blank"
            rel="noreferrer"
            className="rounded-full bg-sky-600 px-6 py-3 text-center text-sm font-bold text-white transition-colors hover:bg-sky-700"
          >
            GitHubで見る
          </a>
          {IS_STORE_PUBLISHED ? (
            <a
              href={MICROSOFT_STORE_URL}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-slate-300 bg-white px-6 py-3 text-center text-sm font-bold text-slate-900 transition-colors hover:border-sky-500 hover:text-sky-700"
            >
              Microsoft Storeで入手
            </a>
          ) : (
            <span
              aria-disabled="true"
              className="cursor-not-allowed rounded-full border border-slate-200 bg-slate-100 px-6 py-3 text-center text-sm font-bold text-slate-500"
            >
              Microsoft Store（審査中）
            </span>
          )}
          <a
            href={PRIVACY_POLICY_URL}
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-slate-300 bg-white px-6 py-3 text-center text-sm font-bold text-slate-900 transition-colors hover:border-sky-500 hover:text-sky-700"
          >
            プライバシーポリシー
          </a>
          <Link
            href="/products"
            className="rounded-full border border-slate-300 bg-white px-6 py-3 text-center text-sm font-bold text-slate-900 transition-colors hover:border-sky-500 hover:text-sky-700"
          >
            製品一覧へ戻る
          </Link>
        </div>
      </section>

      <section className="grid gap-8 md:grid-cols-2">
        <div>
          <h2 className="text-2xl font-bold text-slate-950">Features</h2>
          <div className="mt-5 grid gap-3">
            {features.map((item) => (
              <div
                key={item}
                className="rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm font-semibold leading-relaxed text-slate-700"
              >
                {item}
              </div>
            ))}
          </div>
        </div>
        <div>
          <h2 className="text-2xl font-bold text-slate-950">For / Use Cases</h2>
          <div className="mt-5 space-y-4">
            {useCases.map((item) => (
              <div key={item.title} className="rounded-lg border border-sky-100 bg-sky-50 px-5 py-4">
                <p className="text-sm font-bold text-slate-950">{item.title}</p>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-700">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mt-16 rounded-lg border border-slate-200 bg-slate-50 p-6 md:p-8">
        <h2 className="text-2xl font-bold text-slate-950">Safety</h2>
        <ul className="mt-4 space-y-3 text-sm leading-relaxed text-slate-700">
          {safety.map((item) => (
            <li key={item} className="flex gap-3">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-500" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <a
          href={GITHUB_RELEASES_URL}
          target="_blank"
          rel="noreferrer"
          className="mt-6 inline-flex rounded-full bg-slate-950 px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-slate-800"
        >
          GitHub Releasesで入手
        </a>
      </section>

      <section className="mt-16">
        <h2 className="text-2xl font-bold text-slate-950">動作環境</h2>
        <ul className="mt-4 space-y-2 text-sm leading-relaxed text-slate-700">
          {environmentSpecs.map((item) => (
            <li key={item}>・{item}</li>
          ))}
        </ul>
      </section>

      <section className="mt-16 rounded-2xl border border-slate-200 bg-white p-6 md:p-8">
        <h2 className="text-2xl font-bold text-slate-950">サポート・お問い合わせ</h2>
        <p className="mt-4 text-sm leading-relaxed text-slate-700">
          不具合のご報告や機能に関するご相談は、GitHub Issues またはサイト内のお問い合わせフォームよりご連絡ください。
        </p>
        <dl className="mt-6 space-y-3 text-sm text-slate-700">
          <div className="flex flex-col gap-1 sm:flex-row sm:gap-4">
            <dt className="w-36 shrink-0 font-bold text-slate-950">GitHub Issues</dt>
            <dd>
              <a
                href={GITHUB_ISSUES_URL}
                target="_blank"
                rel="noreferrer"
                className="text-sky-700 underline underline-offset-4"
              >
                NEXSPACE-y/ZeLux Issues
              </a>
            </dd>
          </div>
          <div className="flex flex-col gap-1 sm:flex-row sm:gap-4">
            <dt className="w-36 shrink-0 font-bold text-slate-950">お問い合わせ</dt>
            <dd>
              <Link href="/contact" className="text-sky-700 underline underline-offset-4">
                お問い合わせフォーム
              </Link>
            </dd>
          </div>
          <div className="flex flex-col gap-1 sm:flex-row sm:gap-4">
            <dt className="w-36 shrink-0 font-bold text-slate-950">提供者</dt>
            <dd>{siteConfig.legalName}</dd>
          </div>
        </dl>
      </section>
    </div>
  );
}
