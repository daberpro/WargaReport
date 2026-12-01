import { useState } from "react";
import { ScrollRestoration } from "react-router";
import ModalContainer from "./ModalContainer";
import AccountCreatedModal from "./AccountCreateModal";
import { useSelector } from "react-redux";
import * as YUP from "yup";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useDispatch } from "react-redux";
import { officersActions } from "../../redux/slices/officers.slice";
import { usersActions } from "../../redux/slices/users.slice";
import { randomPasswordGenerator, registerUser } from "../../lib/util";
import { userType } from "../../redux/types";

function PlusIcon() {
    return (
        <svg
            width="1em"
            height="1em"
            viewBox="0 0 12 12"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
        >
            <path
                d="M6 2.5V9.5M2.5 6H9.5"
                stroke="currentColor"
                strokeLinecap="round"
            />
        </svg>
    );
}

export default function OfficerAccounts() {
    const reduxDisptach = useDispatch();
    const { agencies, officers, users } = useSelector((state) => state);
    const [showModal, setShowModal] = useState(false);
    const [showModalCreation, setShowModalCreation] = useState(false);
    const [currentCreatedUserData, setCurrentCreatedUserData] = useState({});
    const [error, setError] = useState(false);

    const schema = YUP.object({
        fullname: YUP.string().required(),
        email: YUP.string().email().required(),
        phone: YUP.string()
            .matches(
                /^\+62?[0-9]+/,
                "invalid phone number, phone number must start with +62",
            )
            .max(14),
    });

    const {
        handleSubmit,
        register,
        formState: { errors },
        reset,
    } = useForm({
        resolver: yupResolver(schema),
    });

    function handleOfficerData(data) {
        const password = randomPasswordGenerator(4);
        const userId = crypto.randomUUID();
        const currentIndex = officers.officers.length + 1;

        const userData = {
            ...userType,
            fullname: data.fullname,
            phone: data.phone,
            email: data.email,
            role: "officer",
            id: userId,
            password: password,
        };

        if (registerUser({...userData, allUsers: users.users}) ==  null) {
            setError(true);
            return;
        }
        setError(false);

        const officerData = {
            userId,
            agencyId: data.agency,
            badgeId:
                agencies.normalizeAgenciesById[data.agency]?.agencyName
                    .split(" ")
                    .map((s) => s[0])
                    .join("")
                    .substring(0, 3) +
                "-JKT-" +
                "0".repeat(Math.max(3 - currentIndex.toString().length, 0)) +
                currentIndex,
        };

        reduxDisptach(usersActions.registerUser(userData));
        reduxDisptach(usersActions.normalizeUsers(userData));
        reduxDisptach(officersActions.addNewOfficer(officerData));
        reduxDisptach(officersActions.normalizeOfficers(officerData));

        reset();
        setCurrentCreatedUserData({
            fullname: userData.fullname,
            agency: agencies.normalizeAgenciesById[officerData.agencyId].agencyName,
            badgeId: officerData.badgeId,
            email: userData.email,
            password
        });
        setShowModal(false);
        setShowModalCreation(true);
    }

    return (
        <>
            <ScrollRestoration />
            <section className="w-full flex flex-col gap-4">
                <div className="flex py-4 items-start justify-between gap-4">
                    <div className="flex flex-col gap-1">
                        <span className="font-ibm-plex-mono text-lg uppercase tracking-widest text-gray-500">
                            Officer accounts
                        </span>
                        <p className="font-public-sans text-lg text-gray-500">
                            {officers.officers.length} officer
                            {officers.officers.length === 1
                                ? "account"
                                : "accounts"}{" "}
                            across {agencies?.agencies?.length} available
                            agencies.
                        </p>
                    </div>
                    <button
                        onClick={() => setShowModal(true)}
                        className="flex items-center gap-2 rounded-full bg-brand-primary px-4 py-2 font-public-sans font-medium text-white cursor-pointer"
                    >
                        <PlusIcon />
                        Add officer account
                    </button>
                </div>

                <div className="overflow-x-auto overflow-hidden rounded-2xl border border-brand-border bg-brand-third">
                    <div className="min-w-[700px] grid grid-cols-[22%_1fr_10%_10%_10%_10%] items-center gap-4 px-5 py-3 border-b border-brand-border bg-black/3 font-ibm-plex-mono uppercase tracking-wider text-gray-500">
                        <span>Officer</span>
                        <span>Agency</span>
                        <span>Badge ID</span>
                        <span>Phone</span>
                        <span>Status</span>
                        <span className="text-right">Action</span>
                    </div>

                    {officers.officers.map((o) => {
                        const userData = users.normalizeUsersById[o.userId];
                        const agencyData = agencies.normalizeAgenciesById[o.agencyId];
                        return (
                            <div
                                key={o.badgeId}
                                className="min-w-[700px] grid grid-cols-[22%_1fr_10%_10%_10%_10%] items-center gap-4 px-5 py-4 border-b border-brand-border last:border-b-0 font-public-sans"
                            >
                                <div className="flex flex-col gap-0.5 min-w-0">
                                    <span className=" font-semibold text-brand-default">
                                        {userData.fullname}
                                    </span>
                                    <span className="truncate  text-gray-500">
                                        {userData.email}
                                    </span>
                                </div>
                                <span className="text-sm text-brand-default">
                                    {agencyData.agencyName}
                                </span>
                                <span className="font-ibm-plex-mono  text-brand-default">
                                    {o.badgeId}
                                </span>
                                <span className="font-ibm-plex-mono  text-brand-default">
                                    {userData.phone}
                                </span>
                                <span className="flex">
                                    <span
                                        className={`rounded-full border px-3 py-0.5 font-ibm-plex-mono uppercase tracking-wider ${
                                            o.active
                                                ? "border-emerald-200 bg-emerald-100 text-emerald-800"
                                                : "border-brand-border bg-black/5 text-gray-500"
                                        }`}
                                    >
                                        {o.active ? "Active" : "Inactive"}
                                    </span>
                                </span>
                                <div className="flex justify-end">
                                    <button onClick={() => {
                                        setCurrentCreatedUserData({
                                            fullname: userData.fullname,
                                            agency: agencyData.agencyName,
                                            badgeId: o.badgeId,
                                            email: userData.email,
                                            password: ""
                                        });
                                        setShowModalCreation(true);
                                    }} className="px-4 cursor-pointer py-2 rounded-4xl bg-brand-third border-brand-border border">
                                        View
                                    </button>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </section>
            <ModalContainer
                title="Create officer account"
                show={showModal}
                showModalFn={setShowModal}
                subtitle={"Officer Access"}
            >
                <form
                    onSubmit={handleSubmit(handleOfficerData)}
                    className="flex overflow-y-auto scrollbar-thin flex-col gap-4"
                >
                    {
                        error &&
                        <div className="p-4 rounded-2xl bg-red-100 text-red-600">
                            officer email already registered please use another email
                        </div>
                    }

                    <div className="flex flex-col gap-2">
                        <label
                            className="uppercase text-brand-default text-sm"
                            htmlFor="fullname"
                        >
                            Full Name
                        </label>
                        <input
                            className="p-4 border border-brand-border rounded-2xl outline-0"
                            {...register("fullname")}
                            type="text"
                            id="fullname"
                        />
                        {errors.fullname && (
                            <span className="text-red-500 w-full text-sm">
                                {errors.fullname.message}
                            </span>
                        )}
                    </div>

                    <div className="flex flex-col gap-2">
                        <label
                            className="uppercase text-brand-default text-sm"
                            htmlFor="email"
                        >
                            Email Address
                        </label>
                        <input
                            className="p-4 border border-brand-border rounded-2xl outline-0"
                            {...register("email")}
                            type="email"
                            id="email"
                        />
                        {errors.email && (
                            <span className="text-red-500 w-full text-sm">
                                {errors.email.message}
                            </span>
                        )}
                    </div>

                    <div className="flex flex-col gap-2">
                        <label
                            className="uppercase text-brand-default text-sm"
                            htmlFor="phone"
                        >
                            Phone Number
                        </label>
                        <input
                            className="p-4 border border-brand-border rounded-2xl outline-0"
                            {...register("phone")}
                            type="tel"
                            id="phone"
                        />
                        {errors.phone && (
                            <span className="text-red-500 w-full text-sm">
                                {errors.phone.message}
                            </span>
                        )}
                    </div>

                    <div className="flex flex-col gap-2">
                        <label
                            className="uppercase text-brand-default text-sm"
                            htmlFor="agency"
                        >
                            Agency
                        </label>
                        <select
                            className="p-4 border border-brand-border rounded-2xl outline-0"
                            {...register("agency")}
                            id="agency"
                        >
                            {agencies?.agencies?.map((d, i) => {
                                return (
                                    <option value={d.id} key={"agencies-" + i}>
                                        {d.agencyName}
                                    </option>
                                );
                            })}
                        </select>
                    </div>

                    <div className="flex flex-col gap-2">
                        <label
                            className="uppercase text-brand-default text-sm"
                            htmlFor="badgeId"
                        >
                            Badge ID
                        </label>
                        <input
                            placeholder="Auto-generated if blank"
                            className="p-4 border border-brand-border rounded-2xl outline-0"
                            {...register("badgeId")}
                            type="text"
                            id="badgeId"
                        />
                        <span className="text-sm text-brand-default">
                            Officers sign in with this email and the generated
                            password.
                        </span>
                    </div>

                    <div className="flex flex-row justify-end gap-4 py-4 border-t border-t-brand-border flex-wrap">
                        <button
                            className="px-4 py-2 cursor-pointer rounded-4xl border border-brand-border"
                            type="reset"
                        >
                            Cancel
                        </button>
                        <button
                            className="px-4 cursor-pointer py-2 bg-brand-primary text-white rounded-4xl"
                            type="submit"
                        >
                            Create account
                        </button>
                    </div>
                </form>
            </ModalContainer>
            <AccountCreatedModal
                officer={{ ...currentCreatedUserData }}
                password={currentCreatedUserData.password}
                setShow={setShowModalCreation}
                show={showModalCreation}
            />
        </>
    );
}
