// Flow 01 entry screens: A01 Welcome, A02 Create Account, A03 Choose Role, A04 Sign In.
import { useRef, useState } from 'react';
import { Screen } from '../../layout/layout';
import { Button, ListRow, TextField } from '../../components/ui';
import { Icon } from '../../components/Icon';
import { Photo } from '../../components/Photo';
import { navigate } from '../../router/hashRouter';
import { chooseRole, createAccount, signIn, signInWithApple } from '../../services';
import { useDB } from '../../data/store';
import * as sel from '../../data/selectors';
import type { Role } from '../../data/schema';

type P = { screen: string; params: Record<string, string>; query: URLSearchParams };

export function AuthScreens({ screen, query }: P) {
  if (screen === 'A01') return <A01Welcome />;
  if (screen === 'A02') return <A02CreateAccount role={roleFrom(query)} />;
  if (screen === 'A03S') return <A03Start />;
  if (screen === 'A03') return <A03ChooseRole />;
  return <A04SignIn />;
}

const roleFrom = (q: URLSearchParams): Role | null => (q.get('role') === 'teacher' ? 'teacher' : q.get('role') === 'student' ? 'student' : null);
const ONBOARDING: Record<Role, string> = { student: '/s/onboarding/interests', teacher: '/t/onboarding/type' };

/** After an account exists: apply the role chosen before sign-up, or ask for one. */
function enter(userId: string, role: Role | null, isNew: boolean) {
  if (isNew && role) {
    chooseRole(userId, role);
    navigate(ONBOARDING[role], { replace: true });
  } else navigate(isNew ? '/role' : '/', { replace: true });
}

function useApple(role: Role | null = null) {
  const [loading, setLoading] = useState(false);
  const run = async () => {
    setLoading(true);
    const r = await signInWithApple();
    setLoading(false);
    if (r.ok) enter(r.value.id, role, r.value.isNew);
  };
  return { loading, run };
}

/** The two ways to use Underground. Choosing one moves on at once: no separate Continue. */
const ROLE_OPTIONS: { value: Role; title: string; sub: string }[] = [
  { value: 'student', title: 'I want to learn', sub: 'Find a teacher and book a weekly lesson' },
  { value: 'teacher', title: 'I want to teach', sub: 'Publish a course, take bookings, get paid' },
];

function RoleList({ onChoose }: { onChoose: (r: Role) => void }) {
  return (
    <div className="group" role="list" aria-label="How you will use Underground">
      {ROLE_OPTIONS.map((o) => (
        <div role="listitem" key={o.value}>
          <ListRow title={o.title} subtitle={o.sub} chevron onClick={() => onChoose(o.value)} />
        </div>
      ))}
    </div>
  );
}

const AppleIcon = <Icon name="apple.logo" size={20} />;

function A01Welcome() {
  return (
    <Screen
      title="Welcome"
      plain
      noNav
      bottomGlass={false}
      bottom={
        <>
          <Button onClick={() => navigate('/start')}>Get started</Button>
          <Button variant="plain" onClick={() => navigate('/signin')}>
            Sign in
          </Button>
        </>
      }
    >
      <div className="welcome">
        <div className="hero-media welcome__media">
          <Photo name="welcome" eager />
        </div>
        <div className="title-block">
          <p className="t-s semibold c-secondary">Scale by Underground</p>
          <h1 className="t-l">Music starts here.</h1>
          <p className="t-m c-secondary">Find your next music teacher, learn at your pace, or share your skills with students.</p>
        </div>
      </div>
    </Screen>
  );
}

function A04SignIn() {
  const apple = useApple(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const pwRef = useRef<HTMLInputElement>(null);
  const submit = async () => {
    setLoading(true);
    const r = await signIn(email, password);
    setLoading(false);
    if (!r.ok) {
      setError(r.message);
      pwRef.current?.focus();
      return;
    }
    navigate('/', { replace: true });
  };
  return (
    <Screen
      title="Sign in"
      navTitle
      ownHeading
      back
      bottom={
        <>
          <Button onClick={submit} loading={loading}>
            Sign in
          </Button>
          <p className="bottombar__note">You return to the role and tab you used last.</p>
        </>
      }
    >
      <form
        className="stack-16"
        onSubmit={(e) => {
          e.preventDefault();
          submit();
        }}
      >
        <h1 className="t-l">Welcome back</h1>
        <Button variant="gray" onClick={apple.run} loading={apple.loading} icon={AppleIcon}>
          Sign in with Apple
        </Button>
        <p className="t-s c-secondary center">or use your email</p>
        <TextField
          label="Email"
          type="email"
          autoComplete="email"
          inputMode="email"
          enterKeyHint="next"
          value={email}
          onChange={(v) => {
            setEmail(v);
            setError(null);
          }}
        />
        <TextField
          ref={pwRef}
          label="Password"
          reveal
          autoComplete="current-password"
          enterKeyHint="done"
          value={password}
          onChange={(v) => {
            setPassword(v);
            setError(null);
          }}
          error={error}
        />
        <div>
          <button type="button" className="link-btn" aria-disabled="true" aria-describedby="forgot-soon">
            Forgot password?
          </button>{' '}
          <span id="forgot-soon" className="t-s c-tertiary">
            Coming soon
          </span>
        </div>
        <button type="submit" hidden />
      </form>
    </Screen>
  );
}

function validate(name: string, email: string, password: string, dob: string) {
  const errs: Record<string, string> = {};
  if (!name.trim()) errs.name = 'Enter your full name.';
  if (!email.trim()) errs.email = 'Enter your email.';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) errs.email = 'Enter an email like name@example.com.';
  if (password.length < 8) errs.password = 'Use at least 8 characters.';
  if (!dob) errs.dob = 'Enter your date of birth.';
  else if (new Date(dob).getTime() > Date.now()) errs.dob = 'Enter a date in the past.';
  return errs;
}

function A02CreateAccount({ role }: { role: Role | null }) {
  const apple = useApple(role);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [dob, setDob] = useState('');
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [submitted, setSubmitted] = useState(false);
  const [inUse, setInUse] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const refs = { name: useRef<HTMLInputElement>(null), email: useRef<HTMLInputElement>(null), password: useRef<HTMLInputElement>(null), dob: useRef<HTMLInputElement>(null) };
  const errs = validate(name, email, password, dob);
  const show = (k: string) => (submitted || touched[k] ? errs[k] : undefined);
  const emailInUse = inUse !== null && inUse === email.trim().toLowerCase();
  const submit = async () => {
    setSubmitted(true);
    const first = (['name', 'email', 'password', 'dob'] as const).find((k) => errs[k]);
    if (first) {
      refs[first].current?.focus();
      return;
    }
    if (emailInUse) return;
    setLoading(true);
    const r = await createAccount({ name, email, password, dateOfBirth: dob });
    setLoading(false);
    if (!r.ok) {
      if (r.code === 'email_in_use') setInUse(email.trim().toLowerCase());
      return;
    }
    enter(r.value, role, true);
  };
  const blur = (k: string) => () => setTouched((t) => ({ ...t, [k]: true }));
  return (
    <Screen
      title="Create your account"
      back
      bottom={
        <>
          <Button onClick={submit} loading={loading} disabled={emailInUse} describedBy={emailInUse ? 'in-use' : undefined}>
            Create account
          </Button>
          <p className="bottombar__note">By creating an account you agree to the Terms and Privacy Policy.</p>
        </>
      }
    >
      <form
        className="stack-16"
        onSubmit={(e) => {
          e.preventDefault();
          submit();
        }}
        noValidate
      >
        <div className="title-block">
          <h1 className="t-l">Create your account</h1>
          <p className="t-m c-secondary">{role === 'teacher' ? 'Next, you set up your teaching profile.' : role === 'student' ? 'Next, tell us what you want to play.' : 'Then choose how you will use Underground.'}</p>
        </div>
        <Button variant="gray" onClick={apple.run} loading={apple.loading} icon={AppleIcon}>
          Continue with Apple
        </Button>
        <p className="t-s c-secondary center">or use your email</p>
        <TextField ref={refs.name} label="Full name" autoComplete="name" enterKeyHint="next" value={name} onChange={setName} onBlur={blur('name')} error={show('name')} />
        <TextField ref={refs.email} label="Email" type="email" inputMode="email" autoComplete="email" enterKeyHint="next" value={email} onChange={setEmail} onBlur={blur('email')} error={show('email')} />
        <TextField
          ref={refs.password}
          label="Password"
          reveal
          autoComplete="new-password"
          enterKeyHint="next"
          value={password}
          onChange={setPassword}
          onBlur={blur('password')}
          error={show('password')}
          helper="At least 8 characters."
        />
        <TextField
          ref={refs.dob}
          label="Date of birth"
          type="date"
          autoComplete="bday"
          value={dob}
          onChange={setDob}
          onBlur={blur('dob')}
          error={show('dob')}
          helper="Used to confirm your age. Students under 18 book with a parent or guardian."
          max="2026-12-31"
        />
        {emailInUse && (
          <p id="in-use" className="t-m c-secondary" role="alert">
            Is this you?{' '}
            <button type="button" className="semibold" style={{ color: 'var(--text-primary)', minHeight: 44 }} onClick={() => navigate('/signin')}>
              Sign in instead
            </button>
          </p>
        )}
        <button type="submit" hidden />
      </form>
    </Screen>
  );
}

function A03Start() {
  return (
    <Screen title="What brings you here?" back>
      <div className="stack">
        <div className="title-block">
          <h1 className="t-l">What brings you here?</h1>
          <p className="t-m c-secondary">Choose one to start. You can add the other later in Account.</p>
        </div>
        <RoleList onChoose={(r) => navigate(`/signup?role=${r}`)} />
      </div>
    </Screen>
  );
}

function A03ChooseRole() {
  const db = useDB();
  const me = sel.currentUser(db);
  return (
    <Screen title="How will you use Underground?" back>
      <div className="stack">
        <div className="title-block">
          <h1 className="t-l">How will you use Underground?</h1>
          <p className="t-m c-secondary">Choose one to start. You can add the other later in Account.</p>
        </div>
        <RoleList
          onChoose={(r) => {
            if (!me) return;
            chooseRole(me.id, r);
            navigate(ONBOARDING[r]);
          }}
        />
      </div>
    </Screen>
  );
}
