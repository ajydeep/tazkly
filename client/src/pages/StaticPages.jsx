import React from 'react';
import { Link } from 'react-router-dom';

function PageShell({ title, subtitle, children }) {
  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-3xl mx-auto px-6 py-16">
        <Link to="/" className="text-sm text-emerald-700 hover:text-emerald-800 hover:underline">
          &larr; Back to home
        </Link>
        <h1 className="text-4xl font-bold text-gray-900 mt-4 mb-2">{title}</h1>
        {subtitle && <p className="text-gray-600 mb-10">{subtitle}</p>}
        <div className="prose prose-neutral max-w-none text-gray-700 leading-relaxed space-y-6">
          {children}
        </div>
      </div>
    </div>
  );
}

export function FeaturesPage() {
  return (
    <PageShell
      title="Features"
      subtitle="The core things Tazkly does well, without the noise."
    >
      <p>
        Tazkly is built around a small, focused set of features that teams
        actually use day to day. We did not try to build everything — just the
        parts most teams complain about being missing in heavy tools like
        Asana or Jira.
      </p>

      <h2 className="text-xl font-semibold text-gray-900">Projects and roles</h2>
      <p>
        Create a project in seconds. The creator becomes the project admin and
        can invite teammates by email. Roles are per project, so a person can
        be admin in one project and a member in another.
      </p>

      <h2 className="text-xl font-semibold text-gray-900">Tasks</h2>
      <p>
        Tasks have a title, description, due date, priority, and an assignee.
        You can move them between <span className="font-medium">To Do</span>,{' '}
        <span className="font-medium">In Progress</span> and{' '}
        <span className="font-medium">Done</span> with drag and drop.
      </p>

      <h2 className="text-xl font-semibold text-gray-900">Dashboard</h2>
      <p>
        Each project has a small dashboard at the top: total tasks, status
        split, overdue count and tasks per teammate. It is meant to give a
        quick gut feel, not a 12-tab analytics suite.
      </p>

      <h2 className="text-xl font-semibold text-gray-900">Invites that don’t fail</h2>
      <p>
        You can invite someone even if they don’t have an account yet. The
        moment they sign up with that email, they’re auto-added to the project
        with the role you picked.
      </p>
    </PageShell>
  );
}

export function PricingPage() {
  return (
    <PageShell
      title="Pricing"
      subtitle="Right now, Tazkly is free while we’re early."
    >
      <p>
        We don’t have paid tiers yet. Tazkly is currently in an early stage
        and we’d rather get the product right before charging for it. If
        there’s ever a paid plan, free users will keep their existing data —
        we’re not going to lock anything behind a paywall after the fact.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 not-prose">
        <div className="border border-gray-200 rounded-lg p-6">
          <p className="text-sm text-gray-500 mb-1">Free</p>
          <p className="text-3xl font-bold text-gray-900 mb-4">$0</p>
          <ul className="text-sm text-gray-700 space-y-2">
            <li>Unlimited projects</li>
            <li>Unlimited tasks</li>
            <li>Up to 10 members per project</li>
            <li>Email invites</li>
          </ul>
        </div>
        <div className="border border-gray-200 rounded-lg p-6 bg-gray-50">
          <p className="text-sm text-gray-500 mb-1">Team (coming later)</p>
          <p className="text-3xl font-bold text-gray-900 mb-4">TBD</p>
          <ul className="text-sm text-gray-700 space-y-2">
            <li>Larger teams</li>
            <li>Activity log</li>
            <li>Priority support</li>
            <li>Probably more, we’re still deciding</li>
          </ul>
        </div>
      </div>
    </PageShell>
  );
}

export function SecurityPage() {
  return (
    <PageShell
      title="Security"
      subtitle="What we do, and what we don’t pretend to do."
    >
      <p>
        Tazkly uses standard practices for a small web app. We don’t claim to
        be enterprise-grade, but here’s exactly what is in place today.
      </p>
      <ul className="list-disc pl-6">
        <li>Passwords are hashed with bcrypt before being stored.</li>
        <li>Authentication uses signed JWT tokens.</li>
        <li>API routes are protected and check project membership.</li>
        <li>Role checks are enforced server-side, not just in the UI.</li>
        <li>HTTPS is handled by the deployment platform.</li>
      </ul>
      <p>
        We do not run penetration tests yet, and we don’t have a SOC2 report.
        If you’re evaluating Tazkly for sensitive data, please email us first.
      </p>
    </PageShell>
  );
}

export function DocsPage() {
  return (
    <PageShell
      title="Docs"
      subtitle="The short version. Most of the app should explain itself."
    >
      <h2 className="text-xl font-semibold text-gray-900">Getting started</h2>
      <ol className="list-decimal pl-6">
        <li>Create an account.</li>
        <li>Create your first project. You become its admin.</li>
        <li>Add members by email under the Members button.</li>
        <li>Create tasks, assign them, set due dates.</li>
      </ol>

      <h2 className="text-xl font-semibold text-gray-900">Roles</h2>
      <p>
        <span className="font-medium">Admins</span> can create, edit, delete
        and reassign tasks, plus add or remove members.{' '}
        <span className="font-medium">Members</span> can view the project and
        update only the tasks assigned to them.
      </p>

      <h2 className="text-xl font-semibold text-gray-900">Inviting people</h2>
      <p>
        Type any email. If they already have a Tazkly account, they’re added
        immediately. If not, an invite is saved and applied automatically the
        moment they sign up with that email.
      </p>

      <h2 className="text-xl font-semibold text-gray-900">API</h2>
      <p>
        The backend is a plain REST API at <code>/auth</code>,{' '}
        <code>/projects</code>, <code>/tasks</code> and{' '}
        <code>/dashboard</code>. We’ll publish a proper API reference later.
      </p>
    </PageShell>
  );
}

export function BlogPage() {
  const posts = [
    {
      title: 'Why we’re building Tazkly',
      date: 'April 12, 2026',
      excerpt:
        'A short note on why most task tools feel heavy, and what we are trying to do differently.',
    },
    {
      title: 'Roles done right',
      date: 'April 24, 2026',
      excerpt:
        'How we made roles per-project instead of global, and why it removed a whole class of bugs.',
    },
    {
      title: 'Invites that don’t require accounts',
      date: 'May 1, 2026',
      excerpt:
        'You shouldn’t have to ask your teammate to “sign up first” before adding them. Here is how we fixed that.',
    },
  ];

  return (
    <PageShell title="Blog" subtitle="Notes from the team. Nothing scheduled, nothing forced.">
      <div className="not-prose space-y-6">
        {posts.map((post) => (
          <article
            key={post.title}
            className="border border-neutral-200 rounded-lg p-6 hover:border-emerald-300 hover:shadow-sm transition"
          >
            <p className="text-xs text-gray-500 mb-2">{post.date}</p>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">{post.title}</h3>
            <p className="text-gray-700 text-sm">{post.excerpt}</p>
          </article>
        ))}
      </div>
    </PageShell>
  );
}

export function SupportPage() {
  return (
    <PageShell
      title="Support"
      subtitle="Found a bug? Stuck somewhere? Tell us."
    >
      <p>
        Tazkly is a small project. There’s no ticketing system or chatbot. The
        fastest way to get help is to email us directly and describe what
        happened, what you expected, and what you saw.
      </p>
      <ul className="list-disc pl-6">
        <li>Email: support@tazkly.app</li>
        <li>GitHub issues: open one if you’d rather track it publicly.</li>
        <li>Response time: usually under 1–2 business days.</li>
      </ul>
      <p>
        Please don’t share your password in the email. Ever. We will never
        ask for it.
      </p>
    </PageShell>
  );
}

export function PrivacyPage() {
  return (
    <PageShell
      title="Privacy"
      subtitle="Last updated April 2026."
    >
      <p>
        Tazkly stores only what we need to make the product work: your name,
        email, hashed password, and the projects and tasks you create. We do
        not sell your data. We do not run third-party advertising trackers.
      </p>
      <h2 className="text-xl font-semibold text-gray-900">What we store</h2>
      <ul className="list-disc pl-6">
        <li>Account info (name, email, hashed password).</li>
        <li>Projects, members, tasks and their metadata.</li>
        <li>Basic technical logs (errors, request paths) for short windows.</li>
      </ul>
      <h2 className="text-xl font-semibold text-gray-900">What we don’t do</h2>
      <ul className="list-disc pl-6">
        <li>No selling of data to third parties.</li>
        <li>No ad tracking pixels.</li>
        <li>No reading the contents of your tasks for marketing.</li>
      </ul>
      <p>
        You can request account deletion any time by emailing support.
      </p>
    </PageShell>
  );
}

export function TermsPage() {
  return (
    <PageShell
      title="Terms of Use"
      subtitle="Plain English. No 40-page PDF."
    >
      <p>
        By using Tazkly you agree to use it for normal task and project
        management — no spamming, no abuse, no illegal stuff. We provide the
        service as-is and do our best to keep it running, but we can’t
        promise zero downtime.
      </p>
      <ul className="list-disc pl-6">
        <li>You’re responsible for keeping your password safe.</li>
        <li>Don’t upload content you don’t have rights to.</li>
        <li>We can suspend accounts that abuse the service.</li>
        <li>If we ever change these terms, we’ll update this page.</li>
      </ul>
    </PageShell>
  );
}

export function LicensePage() {
  return (
    <PageShell
      title="License"
      subtitle="Open and reusable, with the usual caveats."
    >
      <p>
        Tazkly’s source code is released under the MIT license. That means you
        can read it, fork it, run it, and modify it — including for commercial
        projects — as long as the original copyright notice stays intact.
      </p>
      <pre className="bg-gray-50 border border-gray-200 rounded-lg p-4 text-xs text-gray-800 overflow-x-auto">
{`MIT License

Copyright (c) ${new Date().getFullYear()} Tazkly

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.`}
      </pre>
    </PageShell>
  );
}
