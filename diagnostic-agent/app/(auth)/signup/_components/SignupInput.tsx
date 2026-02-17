interface SignupInputProps {
    type: string;
    name: string;
    placeholder: string;
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export default function SignupInput({
    type,
    name,
    placeholder,
    onChange,
}: SignupInputProps) {
    return (
        <input
            type={type}
            name={name}
            placeholder={placeholder}
            className="w-full p-2 rounded bg-zinc-800"
            onChange={onChange}
        />
    );
}
